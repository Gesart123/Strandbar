<script>
	const { message } = $props();
</script>

<div class="box">
	<p>{message}</p>
</div>

<style>
	.box {
		background: linear-gradient(135deg, #e63946, #d00000);
		color: #fff;
		display: flex;
		justify-content: center;
		align-items: center;
		min-height: 40px;
		box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
		padding: 12px 20px;
		margin: 12px auto;
		border-radius: 12px;
		width: fit-content;
	}
	p {
		font-family: 'Courier New', Courier, monospace;
		font-size: 1.1rem;
		margin: 0;
	}
</style>
