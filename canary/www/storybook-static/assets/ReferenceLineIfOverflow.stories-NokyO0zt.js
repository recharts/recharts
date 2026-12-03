import{R as e}from"./iframe-BUCaaPwV.js";import{R as a}from"./zIndexSlice-DhTIWN_q.js";import{C as p}from"./ComposedChart-CRDe7QbS.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-j9hfqTxd.js";import{X as f}from"./XAxis-dm4lZsU9.js";import{Y as l}from"./YAxis-DX0_kuT_.js";import{L as d}from"./Line-y5Nu9nNB.js";import{R as h}from"./ReferenceLine-BBK_EOxB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-IX_e05.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-PMI8xjNM.js";import"./index-BaxmhJKU.js";import"./index-C7dgTIL3.js";import"./RechartsWrapper-CGEVyI3L.js";import"./axisSelectors-DLpUDzzi.js";import"./polarAxisSelectors-BY038PlH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CjJv0Pvn.js";import"./index-Cr3Wxoqe.js";import"./index-C9AsCQ_G.js";import"./renderedTicksSlice-DldHbocl.js";import"./index-B59ujjCG.js";import"./fillDefinitions-DvPuhSGg.js";import"./CartesianChart-qPCjrcs_.js";import"./chartDataContext-DDSeeurb.js";import"./CategoricalChart-C0woF-xG.js";import"./CartesianAxis-BgRe4vm_.js";import"./Layer-GAfpz1rX.js";import"./Text-nbccyvPv.js";import"./ZIndexLayer-Bz-3rI6H.js";import"./Label-BxD6yuJn.js";import"./types-By6VhsdR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DiZX1Epf.js";import"./Curve-C-i1JEvJ.js";import"./step-M4NNv8gf.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DcDDLgyI.js";import"./dataEntryStyles-CnvWZMMW.js";import"./ActivePoints-DraILuDn.js";import"./Dot-CVniAgbW.js";import"./activeStyles-CjjQsZxQ.js";import"./useAnimationId-Br1QCPeJ.js";import"./Symbols-5qe0FIQQ.js";import"./symbol-CTKvvtw8.js";import"./ErrorBarContext-u7ewWb3i.js";import"./SetGraphicalItem-BuUJ-Yta.js";import"./ActiveShapeUtils-73ig06lN.js";import"./useEffectiveDataKey-Bu1JGuRw.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
