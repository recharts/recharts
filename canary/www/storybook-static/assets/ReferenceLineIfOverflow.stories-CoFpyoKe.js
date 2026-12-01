import{R as e}from"./iframe-BANK8_VG.js";import{R as a}from"./zIndexSlice-BL0SIUUE.js";import{C as p}from"./ComposedChart-BZjD7uud.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DlFdGjJ6.js";import{X as f}from"./XAxis-DGRapR7y.js";import{Y as l}from"./YAxis-DPj4OCoc.js";import{L as d}from"./Line-j-OJn65R.js";import{R as h}from"./ReferenceLine-BqIGJoMO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSaM5RST.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BPn_YTcJ.js";import"./index-BCpK-ST5.js";import"./index-BlmxtBPO.js";import"./RechartsWrapper-TzUeiNjP.js";import"./axisSelectors-ClqYSklM.js";import"./polarAxisSelectors-Gouo88zg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-NNrKGlGH.js";import"./index-MuZ7UtNE.js";import"./index-f3nQZEHo.js";import"./renderedTicksSlice-BpJT8-CD.js";import"./index-XGz9L9Td.js";import"./fillDefinitions-DivtCVOF.js";import"./CartesianChart-DySQJodI.js";import"./chartDataContext-ouIGtyQJ.js";import"./CategoricalChart-BiO8mAgu.js";import"./CartesianAxis-CufkTY1s.js";import"./Layer-JwOGh63f.js";import"./Text-gtNBju10.js";import"./ZIndexLayer-DFrzAyKZ.js";import"./Label-DBuQXTOa.js";import"./types-DmdIKPBn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-De21Aw8u.js";import"./Curve-CeEn0U3n.js";import"./step-CAyB_Pnm.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Dto1JkmS.js";import"./dataEntryStyles-q4AYdUlo.js";import"./ActivePoints-DkBKmOLw.js";import"./Dot-Bh3Lyy9C.js";import"./activeStyles-C5gIEGSy.js";import"./useAnimationId-BRP8Jpjz.js";import"./Symbols-Dt0DsGqb.js";import"./symbol-CioYL77S.js";import"./ErrorBarContext-CGCWNw4E.js";import"./SetGraphicalItem-mXfcFmfW.js";import"./ActiveShapeUtils-hJjfS1Cd.js";import"./useEffectiveDataKey-sXZr6kVB.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
