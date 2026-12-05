import{R as e}from"./iframe-DVKB1Cvi.js";import{R as a}from"./zIndexSlice-BQOz6z2v.js";import{C as p}from"./ComposedChart-Co76Y9p-.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BV_OSjtc.js";import{X as f}from"./XAxis-DOvsSkDS.js";import{Y as l}from"./YAxis-Y9BzyWGM.js";import{L as d}from"./Line-CljbBlif.js";import{R as h}from"./ReferenceLine-BBvtVBJz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-COZWk0IP.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-ChdzBqnx.js";import"./index-CqBNpOyg.js";import"./index-ytvIF__v.js";import"./RechartsWrapper-6qwXUNH_.js";import"./axisSelectors-BzKH_6xp.js";import"./polarAxisSelectors-DpBWcm-P.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DnGITasq.js";import"./index-C-X8Pb32.js";import"./index-B4vvq0GJ.js";import"./renderedTicksSlice-B7wX7E2a.js";import"./index-D6GGByAU.js";import"./fillDefinitions-CDudqjwF.js";import"./CartesianChart-D9kEwLql.js";import"./chartDataContext-vQEgm9up.js";import"./CategoricalChart-BMC5MBq4.js";import"./CartesianAxis-wU3xU0md.js";import"./Layer-CvzdCOZ-.js";import"./Text-SuEoga3D.js";import"./ZIndexLayer-lk15BKmV.js";import"./Label-DRd7kwT3.js";import"./types-CXZZ3_Fj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-t3csaFxz.js";import"./Curve-DdIaMTBv.js";import"./step-DZJDQr90.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DkyH4yaA.js";import"./dataEntryStyles-CrKLSj-U.js";import"./ActivePoints-CaahKIEf.js";import"./Dot-CRgitebC.js";import"./activeStyles-BH16cxpJ.js";import"./useAnimationId-BaNDHDHm.js";import"./Symbols-CWqyXPlD.js";import"./symbol-B3wagsk3.js";import"./ErrorBarContext-DJPh77Ex.js";import"./SetGraphicalItem-CgAJsrB8.js";import"./ActiveShapeUtils-DFE_3tiw.js";import"./useEffectiveDataKey-C9HS4eMi.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
