import{R as e}from"./iframe-BEvvgW77.js";import{R as a}from"./zIndexSlice-C7DadGjn.js";import{C as p}from"./ComposedChart-CuvHFAPN.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-pCfT8EcL.js";import{X as f}from"./XAxis-HZzVxfoX.js";import{Y as l}from"./YAxis-CeTM1DzN.js";import{L as d}from"./Line-CY2PFNuB.js";import{R as h}from"./ReferenceLine-B0Zm8sq3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-GJAS_6lV.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BClGuuwJ.js";import"./index-DO96BVV9.js";import"./index-BJpzC8Ql.js";import"./RechartsWrapper-DD1Un3lm.js";import"./axisSelectors-y3MwpLwA.js";import"./polarAxisSelectors-COoCAs89.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-vwmZnifg.js";import"./index-CwhWBEZx.js";import"./index-5Yw0zaPq.js";import"./renderedTicksSlice-YvEDv1OQ.js";import"./index-CIVU0P08.js";import"./fillDefinitions-CUgJClzH.js";import"./CartesianChart-DzTcOtgV.js";import"./chartDataContext-DEyqtYhC.js";import"./CategoricalChart-CPSZi1o4.js";import"./CartesianAxis-CZ0nu7PW.js";import"./Layer-BMvuTKBf.js";import"./Text-BD-3gfAx.js";import"./ZIndexLayer-NLzQr2jY.js";import"./Label-CSayUAcR.js";import"./types-BJGsOevm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-B216TZO3.js";import"./Curve-BX-_E85U.js";import"./step-Cvn-97Az.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BxOgVJxF.js";import"./dataEntryStyles-FOLRUB_1.js";import"./ActivePoints-DBwTyqIf.js";import"./Dot-BYoIbX10.js";import"./activeStyles-CmeOjfp6.js";import"./useAnimationId-qKZc1l-V.js";import"./Symbols-0KjMUvbw.js";import"./symbol-Cz9g06jV.js";import"./ErrorBarContext-BcWZYT20.js";import"./SetGraphicalItem-C-OxU9Zn.js";import"./ActiveShapeUtils-B7MT0h-b.js";import"./useEffectiveDataKey-C7L66YM4.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ye as __namedExportsOrder,ve as default};
