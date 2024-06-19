<template>
	<!-- 电池电量Icon组件 -->
	<div class="electric-panel" :class="bgClass">
		<div class="panel" :style="{ transform: `rotate(${props.rotate}deg)` }" v-if="props.proIsCharge">
			<div class="remainder" :style="{ width: state.batteryNum + '%' }" />
		</div>
		<div class="panel" :style="{ transform: `rotate(${props.rotate}deg)` }" v-else>
			<div class="remainder" :style="{ width: props.quantity + '%' }" />
		</div>
		<div v-show="props.showText" :style="{ marginLeft: (parseFloat(props.rotate) ? 0 : '10') + 'px' }" class="text">
			<!-- 充电中不显示电量百分比 -->
			<!-- <template v-if="!proIsCharge">{{ batteryNum }}%</template> -->
			<div>{{ props.quantity }}%</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, computed } from 'vue';

const props = defineProps({
	quantity: {
		type: Number,
		default: 0,
	},
	showText: {
		type: Boolean,
		default: true,
	},
	proIsCharge: {
		type: Boolean,
		default: false,
	},
	rotate: {
		type: String,
		default: '0',
	},
});

const state = reactive({
	myInterval: 0,
	batteryNum: props.quantity,
});

onMounted(async () => {

	if (props.proIsCharge) {
		handeRecharge();
	}
});

const handeRecharge = async () => {
	clearInterval(state.myInterval);
	state.batteryNum = 0;
	if (props.proIsCharge) {
		// state.myInterval = setInterval( () {
		// 	drawCharge();
		// }, 600);
		state.myInterval = window.setInterval(() => {
			drawCharge();
		}, 600);
	}
};

const drawCharge = async () => {
	// state.batteryNum = state.batteryNum + 5;
	state.batteryNum = state.batteryNum + 5;
	if (state.batteryNum > props.quantity) {
		state.batteryNum = 0;
	}
};

const bgClass = computed(() => {
	if (props.quantity >= 80) {
		return 'success';
	} else if (props.quantity >= 50) {
		return 'warning';
	} else if (props.quantity >= 30) {
		return 'danger';
	} else {
		return 'danger';
	}
});
</script>

<style scoped lang="less">
// custom theme color
@color-primary: #447ced;
@color-success: #13ce66;
@color-warning: #ffba00;
@color-danger: #ff4949;
@color-info: #909399;
@color-white: #fff;

.panel-style(@color) {
	.panel {
		border-color: @color;
		&::before {
			background: @color;
		}
		.remainder {
			background: @color;
		}
	}
	.text {
		color: @color;
	}
}

.electric-panel {
	display: flex;
	justify-content: center;
	align-items: center;
}

.panel {
	box-sizing: border-box;
	width: 80px;
	height: 40px;
	position: relative;
	border: 2px solid #ccc;
	padding: 2px;
	border-radius: 5px;
	&::before {
		content: '';
		border-radius: 0 1px 1px 0;
		height: 10px;
		background: #ccc;
		width: 5px;
		position: absolute;
		top: 50%;
		right: -6px;
		transform: translateY(-50%);
	}
	.remainder {
		border-radius: 1px;
		position: relative;
		height: 100%;
		// width: 0%;
		left: 0;
		top: 0;
		background: #fff;
	}
}

.text {
	text-align: left;
	width: auto;
	font-size: 18px;
}

&.success {
	.panel-style(@color-success);
}

&.warning {
	.panel-style(@color-warning);
}

&.danger {
	.panel-style(@color-danger);
}
</style>
