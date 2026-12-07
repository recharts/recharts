import{R as e}from"./iframe-DrO2pF4n.js";import{R as a}from"./zIndexSlice-CYlY3U4L.js";import{C as p}from"./ComposedChart-Gbp0U4hE.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-QPq07a1d.js";import{X as f}from"./XAxis-DeX8BCu1.js";import{Y as l}from"./YAxis-CIVxQFA6.js";import{L as d}from"./Line-BwftpuId.js";import{R as h}from"./ReferenceLine-C_8uSaY2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dnt9swib.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-bSAI8GOK.js";import"./index-CieacA8s.js";import"./index-CKUo5ZQv.js";import"./RechartsWrapper-DGHoGGQg.js";import"./axisSelectors-Bbh3fchb.js";import"./polarAxisSelectors-CuTcp4t5.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-8NXWakTb.js";import"./index-CVL2zrFQ.js";import"./index-CJfHb6C_.js";import"./renderedTicksSlice-Bd459vbc.js";import"./index-BPdUxO02.js";import"./fillDefinitions-BbeyD_ZQ.js";import"./CartesianChart-BDhhO7EM.js";import"./chartDataContext-C1bsNEPw.js";import"./CategoricalChart-UDg0BP9m.js";import"./CartesianAxis-DIz3z3bB.js";import"./Layer-B1l1D3gS.js";import"./Text-D2lIgNe9.js";import"./ZIndexLayer-f-upwzmC.js";import"./Label-CKWQY3K7.js";import"./types-CKGS4QeT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DtZaD4hd.js";import"./Curve-B9ZWYha6.js";import"./step-Djkv9LuB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Do3dRZbR.js";import"./dataEntryStyles-Ct4k0MJ_.js";import"./ActivePoints-D9qsQiX9.js";import"./Dot-B6PpH71b.js";import"./activeStyles-Vax7Shxi.js";import"./useAnimationId-CKle67R0.js";import"./Symbols-we_U8oIJ.js";import"./symbol-CvndgDHH.js";import"./ErrorBarContext-D-N-mq5j.js";import"./SetGraphicalItem-XZgGPbik.js";import"./ActiveShapeUtils-iQrZ7r5S.js";import"./useEffectiveDataKey-6LaKyej8.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
