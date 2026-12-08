import{R as e}from"./iframe-C_6BDJOA.js";import{R as a}from"./zIndexSlice-DiLkWL0U.js";import{C as p}from"./ComposedChart-DoEq2iYz.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-XOJaFko8.js";import{X as f}from"./XAxis-gEzW0p60.js";import{Y as l}from"./YAxis-CrfnFu3K.js";import{L as d}from"./Line-BFxp9aEk.js";import{R as h}from"./ReferenceLine-CJi7BIis.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De88cT5C.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DCoCIxcG.js";import"./index-BTkRzgzL.js";import"./index-DNbLWeIT.js";import"./RechartsWrapper-CYM287mw.js";import"./axisSelectors-ZzaxnRG9.js";import"./polarAxisSelectors-CgEMcRpg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-COo-5mUm.js";import"./index-CJq-pEsS.js";import"./index-CGjq_sgr.js";import"./renderedTicksSlice-1dKL1LxD.js";import"./index-Dw6pRj_L.js";import"./fillDefinitions-JZCbMWbG.js";import"./CartesianChart-i7Ih79-y.js";import"./chartDataContext-C_d4Ue9W.js";import"./CategoricalChart-Ba61VNO_.js";import"./CartesianAxis-ZLZ0ToR4.js";import"./Layer-B0vt_DHR.js";import"./Text-BPlTzEdv.js";import"./ZIndexLayer-BZ9ItaCV.js";import"./Label-DrsLfH4m.js";import"./types-CldzI1so.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Ck5XpWEY.js";import"./Curve-CzYLqnGI.js";import"./step-PjvSxoOB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BXnmmtrF.js";import"./dataEntryStyles-BvwWeU3f.js";import"./ActivePoints-KWZJ0yfF.js";import"./Dot-CugENm2B.js";import"./activeStyles-DbGvNQUm.js";import"./useAnimationId-Ba0--UMm.js";import"./Symbols-CBYUI5G4.js";import"./symbol-KpAeN-gE.js";import"./ErrorBarContext-mbp79UiM.js";import"./SetGraphicalItem-BFLAM1ml.js";import"./ActiveShapeUtils-B5_sFJuT.js";import"./useEffectiveDataKey-BrdScKwN.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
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
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
