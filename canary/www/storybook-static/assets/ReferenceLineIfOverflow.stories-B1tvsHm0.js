import{R as e}from"./iframe-BBzanN8k.js";import{R as a}from"./zIndexSlice-cFjwfXIR.js";import{C as p}from"./ComposedChart-DzO5ujh0.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DBwGGOCp.js";import{X as f}from"./XAxis-BUQpBu7N.js";import{Y as l}from"./YAxis-BF4rxbeD.js";import{L as d}from"./Line-C2Zs7pIx.js";import{R as h}from"./ReferenceLine-B0XJepTB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjTO9z8x.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-32Oiji43.js";import"./index-D3Y0r9RO.js";import"./index-DFtuFGXl.js";import"./RechartsWrapper-C_udMZoZ.js";import"./axisSelectors-B_MOE-tS.js";import"./polarAxisSelectors-CX9QeYXV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6T6vF5m.js";import"./index-BUuYb-bH.js";import"./index-B2v3fAFL.js";import"./renderedTicksSlice-dGF6_ia-.js";import"./index-Dn-6NWpA.js";import"./fillDefinitions-ClhUyiku.js";import"./CartesianChart-nYlki0S5.js";import"./chartDataContext-DjwOGjcx.js";import"./CategoricalChart-D8OmtX5O.js";import"./CartesianAxis-B6BN_L1j.js";import"./Layer-B7gO5TWi.js";import"./Text-CbbPb3X-.js";import"./ZIndexLayer-BUkjx6-Q.js";import"./Label-CH3_4WLq.js";import"./types-B0qAzGw7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BIUdEzCg.js";import"./Curve-CI4ygxm8.js";import"./step-gjW95bTc.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-2xUBhTuH.js";import"./dataEntryStyles-BoFniryL.js";import"./ActivePoints-CrfARb0n.js";import"./Dot-CKxThBzh.js";import"./activeStyles-DaO2yu8P.js";import"./useAnimationId-6CLyznB1.js";import"./Symbols-tyS_Dk10.js";import"./symbol-Ht3c4w6y.js";import"./ErrorBarContext-CzPaz9KF.js";import"./SetGraphicalItem-DQ-mLK82.js";import"./ActiveShapeUtils-CHUY6bj3.js";import"./useEffectiveDataKey-CjT_xaN8.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
