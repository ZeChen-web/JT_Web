<template>
	<div id="content">
		<!-- 头部标题 -->
		<div class="tops_title">
			<span>水冷信息</span>
			<div class="right_line"></div>
		</div>
		<div class="water_cold">
			<span class="title_spans">水冷控制</span>
			<div class="fouth_wat">
				<div class="item_box public_flex_zong" v-for="(item, index) in info_list" :key="index">
					<div class="left_poli">编号{{ item.sn }}</div>
					<img src="../../../assets/imgs/水冷.png" />
					<div class="status_list_cv">
						<div>
							高压继电器状态: <i>{{ item.tmsHighStatus == 0 ? '断开' : '闭合' }}</i>
						</div>
						<div>
							供应商编号: <i>{{ item.supplierNumber }}</i>
						</div>
						<div>
							软件版本: <i>{{ item.softwareVersion }}</i>
						</div>
						<div>
							需求功率高字节: <i>{{ item.tmsHighPower }}</i>
						</div>
						<div>
							需求功率低字节: <i>{{ item.tmsLowPower }}</i>
						</div>
						<div>
							故障码: <i>{{ item.tmsTroubleCode == 0 ? '无故障' : item.tmsTroubleCode }}</i>
						</div>
					</div>
					<div>
						工作状态:
						<el-tag type="success" v-if="item.f_WorkState == '0'">关机模式</el-tag>
						<el-tag type="info" v-else-if="item.f_WorkState == '1'">制冷模式</el-tag>
						<el-tag type="warning" v-else-if="item.f_WorkState == '2'">制热模式</el-tag>
						<el-tag type="info" v-else>自循环模式</el-tag>
					</div>
					<div class="right_line_span">
						<span>出水温度: {{ item.getOutTemperature }} °C</span>
						<span>回水温度: {{ item.comeBackTemperature }} °C</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';

import { getAPI } from '/@/utils/axios-utils';
import { SysChargeMonitorApi } from '/@/api-services/api';

const info_list = ref([]);

onMounted(async () => {
	handleQuery();
});

const handleQuery = async () => {
	var res = await getAPI(SysChargeMonitorApi).apiGetWhaterCoolListGet();
	console.log(res, 'res');
	info_list.value = res.data.data;
};
</script>

<style scoped lang="less">
#id {
	font-size: 12px;
}

.tops_title {
	display: flex;
	align-items: center;
	width: 100%;
	padding: 20px 0;

	span {
		margin: 0 40px 0 20px;
		color: #fff;
		font-size: 16px;
		font-weight: 600;
	}

	.right_line {
		flex: 1;
		height: 2px;
		border-bottom: 2px solid #ccc;
	}
}

.center_title {
	display: flex;
	padding: 0 20px;
	color: black;
	font-size: 14px;
	font-weight: 600;

	span {
		margin-right: 50px;
	}
}

.wind_pro {
	margin-top: 10px;
	// display: flex;
	// flex-direction: column;
	padding: 0 20px;

	.wind_double {
		margin-top: 10px;
		display: flex;
		height: 200px;

		> div {
			height: 100%;
			border: 1px solid #0046ae;
		}

		.left_wind {
			width: 25%;
			justify-content: flex-start;

			img {
				width: 100px;
				height: 100px;
				margin: 0 20px;
			}

			.right_infos {
				width: 50%;
				height: 100%;

				> div {
					flex: 1;

					span {
						margin: 0 10px;
					}
				}

				.isconning {
					line-height: 30px;
					text-align: center;
					width: 100px;
					border: 1px solid #f16a6a;
					border-radius: 15px;
					color: #0046ae;
				}
			}
		}

		.cent_wind {
			width: 40%;
			margin-left: 20px;

			> div {
				height: 50%;
			}

			.times_top {
				display: flex;
				align-items: center;

				> div {
					flex: 1;
				}
			}
		}
	}
}

.water_cold {
	padding: 10px 20px;

	.fouth_wat {
		margin-top: 10px;
		// height: 250px;
		display: flex;
		flex-wrap: wrap;
		// justify-content: space-between;

		> div {
			margin: 8px;
			width: 30%;
			height: 365px;
			// border: 1px solid #0046ae;
			background: #fff;
			box-shadow: 2px 2px 2px #ccc;
		}

		.item_box {
			position: relative;
			border-radius: 5px;

			img {
				width: 50px;
				height: 50px;
			}

			.left_poli {
				position: absolute;
				width: 50px;
				line-height: 25px;
				font-size: 14px;
				font-weight: 600;
				text-align: center;
				color: #fff;
				left: 0;
				top: 15%;
				border: 1px solid #0046ae;
				border-left: unset;
				background: #f59a23;
			}

			.wat_space {
				width: 100%;
				justify-content: space-evenly;
			}
		}
	}
}

.right_line_span {
	> span {
		padding: 0 10px;
		border-right: 2px solid #ccc;
	}

	> span:last-child {
		border-right: unset;
	}
}

.title_spans {
	color: #fff;
	font-weight: 600;
	border-bottom: 2px solid #0046ae;
}

.isbutton {
	width: 80px;
	line-height: 30px;
	text-align: center;
	// border: 1px solid #ccc;
	border-radius: 5px;
	color: #fff;
	cursor: pointer;
}

.isopen {
	background: #0046ae;
}

.isclose {
	background: #f16a6a;
}

.isrepeart {
	background: #35aedf;
}

.public_flex_heng {
	display: flex;
	justify-content: center;
	align-items: center;
}

.public_flex_zong {
	display: flex;
	flex-direction: column;
	justify-content: space-evenly;
	align-items: center;
}
.status_list_cv {
	width: 50%;
	margin: 5px auto;
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	justify-content: space-evenly;
	> div {
		// width: 150px;
		margin-left: 10px;
		i {
			color: #2067f9;
		}
	}
}
</style>
