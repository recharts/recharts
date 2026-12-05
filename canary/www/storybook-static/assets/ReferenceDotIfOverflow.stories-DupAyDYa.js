import{R as e}from"./iframe-DzthBYZt.js";import{R as m}from"./zIndexSlice-BEpJov5u.js";import{C as s}from"./ComposedChart-CZ2oEr3X.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BJy-bxuW.js";import{X as f}from"./XAxis-C5h9vJdy.js";import{Y as l}from"./YAxis-Bnw6z-9p.js";import{R as d}from"./ReferenceDot-DTsDTUdH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DEfT8M9a.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BoAbQbWW.js";import"./index-U0l50YLF.js";import"./index-nwW05rAR.js";import"./RechartsWrapper-L3CfS_7R.js";import"./axisSelectors-kXjGN2da.js";import"./polarAxisSelectors-B5W6divV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-YqNElM9u.js";import"./index-CHKmP4QD.js";import"./index-t71xcHn0.js";import"./renderedTicksSlice-CuyLe65h.js";import"./index-C54fTeh5.js";import"./fillDefinitions-DnYplCGu.js";import"./CartesianChart-1MCK8zFq.js";import"./chartDataContext-iCkPeVZm.js";import"./CategoricalChart-Cu4Sg0AW.js";import"./CartesianAxis-Dxt3Zv5Q.js";import"./Layer-BDfba7Jl.js";import"./Text-pChCL-5H.js";import"./ZIndexLayer-9IUZRBY8.js";import"./Label-OzVVxp-9.js";import"./types-BR4bX9PV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-lrdoeUaX.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
