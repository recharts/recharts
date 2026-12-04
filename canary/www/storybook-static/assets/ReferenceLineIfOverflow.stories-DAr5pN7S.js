import{R as e}from"./iframe-C-T4iXIq.js";import{R as a}from"./zIndexSlice-OeY4egto.js";import{C as p}from"./ComposedChart-DnXc9wan.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BFukmqjD.js";import{X as f}from"./XAxis-C_ThF_v1.js";import{Y as l}from"./YAxis-WvUDdKnD.js";import{L as d}from"./Line-DuAASxyA.js";import{R as h}from"./ReferenceLine-9JjZHp5u.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cegz2Mip.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-C48PnOmm.js";import"./index-Cz7hdPIF.js";import"./index-DeBWm_Jz.js";import"./RechartsWrapper-CXy24G8O.js";import"./axisSelectors-Bzq4z5Ia.js";import"./polarAxisSelectors-CyM-Qa5u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BvXiNdFa.js";import"./index-3dJl6oyJ.js";import"./index-Cm4OMQnl.js";import"./renderedTicksSlice-BNi4GYX_.js";import"./index-D5x_492X.js";import"./fillDefinitions-CmYwYQB0.js";import"./CartesianChart-CGm55Fdi.js";import"./chartDataContext-c38AbvjC.js";import"./CategoricalChart-DAImXQ5P.js";import"./CartesianAxis-CB9mOkTq.js";import"./Layer-CM56TElF.js";import"./Text-Dz3u7fH_.js";import"./ZIndexLayer-zOAXT7Uv.js";import"./Label-CRUuRLyQ.js";import"./types-IjEUC93m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-Cuy2xAxA.js";import"./Curve-DgR0EfXl.js";import"./step-DtrhuG3-.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CXbE0FQ8.js";import"./dataEntryStyles-UDWDgneh.js";import"./ActivePoints-BzjVrfz0.js";import"./Dot-RmnDUBlH.js";import"./activeStyles-Db3OfZNe.js";import"./useAnimationId-CNFxS5Q_.js";import"./Symbols-DTimP2h_.js";import"./symbol-CKODqStz.js";import"./ErrorBarContext-DkwHiG3E.js";import"./SetGraphicalItem-CSnxZBV5.js";import"./ActiveShapeUtils-fhmi984_.js";import"./useEffectiveDataKey-B3vIXMnQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
