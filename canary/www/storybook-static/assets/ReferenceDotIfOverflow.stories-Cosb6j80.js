import{R as e}from"./iframe-CF5XyI75.js";import{R as m}from"./zIndexSlice-CfrmGIeL.js";import{C as s}from"./ComposedChart-BMI9ZzT8.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-wUAOHTYz.js";import{X as f}from"./XAxis-Djp9JdQn.js";import{Y as l}from"./YAxis-DMkJDIGQ.js";import{R as d}from"./ReferenceDot-CJwA8Rts.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BMsIP2S6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-ESRbyCM1.js";import"./index-NFvLwr7T.js";import"./index-BLYVAxgf.js";import"./RechartsWrapper-C0TwWZGX.js";import"./axisSelectors-DOx5VTS_.js";import"./polarAxisSelectors-DaPeXlce.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CWBo5wWc.js";import"./index-BbzB167O.js";import"./index-DcMF2teG.js";import"./renderedTicksSlice-CYd15fzz.js";import"./index-Drn2wu1D.js";import"./fillDefinitions-kwwI7QDD.js";import"./CartesianChart-TKw9U7KK.js";import"./chartDataContext-Obn8tbtj.js";import"./CategoricalChart-U2CAnpjK.js";import"./CartesianAxis-DA0p1iMB.js";import"./Layer-hnVGZR9e.js";import"./Text-D55MujJ5.js";import"./ZIndexLayer-Bqnx97DK.js";import"./Label-CBzxLBfr.js";import"./types-V6DEH4uW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-UuY9XIID.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
