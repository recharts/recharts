import{R as e}from"./iframe-DnN01vHc.js";import{R as a}from"./zIndexSlice-D3gpD6xF.js";import{C as p}from"./ComposedChart-BfQziRmW.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BZbgldfW.js";import{X as f}from"./XAxis-CcvuoObq.js";import{Y as l}from"./YAxis-zYcGWT-X.js";import{L as d}from"./Line-DfM9iJb-.js";import{R as h}from"./ReferenceLine-Dif_aAGN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-2-1xizbL.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CBFVjLl1.js";import"./index-CRLHPUw_.js";import"./index-WyVMRx0Y.js";import"./RechartsWrapper-BbuTxQX8.js";import"./axisSelectors-DpQnCAUq.js";import"./polarAxisSelectors-zoqiljhg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ybp5vOgC.js";import"./index-Bnm2rnhY.js";import"./index-xOGwNEHP.js";import"./renderedTicksSlice-BvHNMF1d.js";import"./index-DLIDaOxd.js";import"./fillDefinitions-C0LRStqN.js";import"./CartesianChart-CHcM0AC2.js";import"./chartDataContext-D4VkcqMK.js";import"./CategoricalChart-CQNXG4-L.js";import"./CartesianAxis-kYj2IwRr.js";import"./Layer-fXjnh_Ub.js";import"./Text-BPiyzv8j.js";import"./ZIndexLayer-Ds3u7zzC.js";import"./Label-COanspfY.js";import"./types-Bvjo7pxI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-N5XKQDiv.js";import"./Curve-BmHcgOdA.js";import"./step-DJu0bsI1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DqDXUaqz.js";import"./dataEntryStyles-BhtlkZv_.js";import"./ActivePoints-BfwfRezb.js";import"./Dot-BU6jvBmj.js";import"./activeStyles-BXhwpEv0.js";import"./useAnimationId-C-g0fPcj.js";import"./Symbols-DmX81-Ik.js";import"./symbol-Nws3EsZ-.js";import"./ErrorBarContext-F5L9pXiP.js";import"./SetGraphicalItem-CMH2Wye7.js";import"./ActiveShapeUtils-D91j7FjT.js";import"./useEffectiveDataKey-CksSMp8A.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
