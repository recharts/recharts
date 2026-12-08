import{R as e}from"./iframe-DGesmhLi.js";import{R as a}from"./zIndexSlice-WuNjvjek.js";import{C as p}from"./ComposedChart-BPncvIAe.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-chqD1bgv.js";import{X as f}from"./XAxis-ks4DrKgB.js";import{Y as l}from"./YAxis-DyAEooqe.js";import{L as d}from"./Line-BK0IEXvY.js";import{R as h}from"./ReferenceLine-DspEi5kU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CEKtfOWH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DhIt5nlR.js";import"./index-hY8pduU5.js";import"./index-CEMfRbsx.js";import"./RechartsWrapper-C0jc85JR.js";import"./axisSelectors-CEpT93IM.js";import"./polarAxisSelectors-Dt-jj8ap.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bvmqcy9P.js";import"./index-CwRH-X28.js";import"./index-CpWqBKqt.js";import"./renderedTicksSlice-wvRQJYtr.js";import"./index-DpNCySaW.js";import"./fillDefinitions-CE5IcQMI.js";import"./CartesianChart-Y_f8yENe.js";import"./chartDataContext-DOrZuxrk.js";import"./CategoricalChart-nY6bCqlS.js";import"./CartesianAxis-CPAn6YxS.js";import"./Layer-CPYZrzD6.js";import"./Text-BT8urEin.js";import"./ZIndexLayer-DomeMTFM.js";import"./Label-LoCymn4l.js";import"./types-jZYkQkaf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-mTuaDtHz.js";import"./Curve-JUMG91ut.js";import"./step-Cu4ohVzv.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CVroMSoJ.js";import"./dataEntryStyles-rTX-_Dkp.js";import"./ActivePoints-BaaJvc47.js";import"./Dot-B6xgGl_I.js";import"./activeStyles-B6Nt-Y1f.js";import"./useAnimationId-DHsBjQAD.js";import"./Symbols-B0oWqiWv.js";import"./symbol-CBox61pO.js";import"./ErrorBarContext-B_oOI55X.js";import"./SetGraphicalItem-e65eUKz6.js";import"./ActiveShapeUtils-AFOwwj6S.js";import"./useEffectiveDataKey-B2XIFEPP.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
