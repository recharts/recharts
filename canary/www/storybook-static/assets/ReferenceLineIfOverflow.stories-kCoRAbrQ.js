import{R as e}from"./iframe-DHWBvlXi.js";import{R as a}from"./zIndexSlice-BcGk3Fc4.js";import{C as p}from"./ComposedChart-DAaqcA2r.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-B9GgGM6t.js";import{X as f}from"./XAxis-B3HgEWrK.js";import{Y as l}from"./YAxis-CLpqgkh2.js";import{L as d}from"./Line-DuOF1Lqr.js";import{R as h}from"./ReferenceLine-p0drAKnH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bqqk4yoz.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B-q2SgOJ.js";import"./index-DBEH4e3K.js";import"./index-BMhYwxbm.js";import"./RechartsWrapper-XmiohhEx.js";import"./axisSelectors-BBOtORug.js";import"./polarAxisSelectors-BI5UiJ8r.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6iGtTLG.js";import"./index-fcwDqutU.js";import"./index-HTPsjNQo.js";import"./renderedTicksSlice-Dz8vjfaZ.js";import"./index-BakEhIlh.js";import"./fillDefinitions-DKQklaKS.js";import"./CartesianChart-Dolvc4yk.js";import"./chartDataContext-BgXFJGzY.js";import"./CategoricalChart-DqpgQ3rE.js";import"./CartesianAxis-DceEC92R.js";import"./Layer-C0o-r4cQ.js";import"./Text-BlFB4WQf.js";import"./ZIndexLayer--aAicxP1.js";import"./Label-Ce3j4fvX.js";import"./types-D3yZF-f4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-cjkR2GPc.js";import"./Curve-DW3j8fJg.js";import"./step-CeNzJbxg.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DFB_N62P.js";import"./useAnimationId-BJhcgvzm.js";import"./dataEntryStyles-DeeYz7o-.js";import"./ActivePoints-CWemPrK4.js";import"./Dot-DbvtmlZO.js";import"./activeStyles-Dvi_WpPF.js";import"./Symbols-G-X1PO2k.js";import"./symbol-BA_r60ES.js";import"./ErrorBarContext-u6mCNPCf.js";import"./SetGraphicalItem-DbLQWiWM.js";import"./ActiveShapeUtils-CPGmVZf5.js";import"./useEffectiveDataKey-CpI260r0.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
