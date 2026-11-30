import{R as e}from"./iframe-CFL1Fk_k.js";import{R as a}from"./zIndexSlice-CKDljKzV.js";import{C as p}from"./ComposedChart-DH7LKnrH.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-4ywzAY0a.js";import{X as f}from"./XAxis-C1xkCw7X.js";import{Y as l}from"./YAxis-Uz8-gB7r.js";import{L as d}from"./Line-SEu_K-Df.js";import{R as h}from"./ReferenceLine-UOG5VHqj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-pJMTNBpQ.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-D7zLpPx8.js";import"./index-umABQ3jW.js";import"./index-DYNevy27.js";import"./RechartsWrapper-hBUULpd3.js";import"./axisSelectors-EXuw7N60.js";import"./polarAxisSelectors-D8wCBJqu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-G5N0c8Eh.js";import"./index-DsV4D07u.js";import"./index-D5ZgDqdF.js";import"./renderedTicksSlice-DRmGFd_F.js";import"./index-CkQf8W9S.js";import"./fillDefinitions-CTBzd_r0.js";import"./CartesianChart-BuNe7cZ9.js";import"./chartDataContext-DgwAglyD.js";import"./CategoricalChart-Dbzz1PT7.js";import"./CartesianAxis-Brq-Yqlg.js";import"./Layer-B8X62ydZ.js";import"./Text-tFf-f9ZE.js";import"./ZIndexLayer-BGFxr7P5.js";import"./Label-BrSQqCox.js";import"./types-Dm5MiaO6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot--YIywLIo.js";import"./Curve-Dzvz9fcR.js";import"./step-bdsSRhdc.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dx0Jw4_O.js";import"./ActivePoints-RgQRp8pv.js";import"./Dot-DHBJ3ppt.js";import"./activeStyles-BFjvthGj.js";import"./useAnimationId-C0oYzXNE.js";import"./Symbols-D-dFz4bt.js";import"./symbol-Dl68kvaC.js";import"./ErrorBarContext-D28u5R7_.js";import"./SetGraphicalItem-DeWBjRiH.js";import"./ActiveShapeUtils-FNrt3Wim.js";import"./useEffectiveDataKey-CGEhBy_z.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
