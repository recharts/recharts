import{R as e}from"./iframe-BM7weDHo.js";import{R as a}from"./zIndexSlice-D1FBxgv-.js";import{C as p}from"./ComposedChart-d33goeI1.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DcoN7pnK.js";import{X as f}from"./XAxis-C-ExQ1Wv.js";import{Y as l}from"./YAxis-IO6Nzp4C.js";import{L as d}from"./Line-Bh37lvE1.js";import{R as h}from"./ReferenceLine-CM2Ud16z.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DgEHPig9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dc8_Cras.js";import"./index-iE6QB-Kl.js";import"./index-Ct1JNB_A.js";import"./RechartsWrapper-dRVjp4Gh.js";import"./axisSelectors-DyQKVVRg.js";import"./polarAxisSelectors-B82vuvR8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BV3rb3Ie.js";import"./index-OT8niHCP.js";import"./renderedTicksSlice-BWFRjKn-.js";import"./index-BglS5sx6.js";import"./fillDefinitions-SjiVHOJ3.js";import"./CartesianChart-Cf2fOKNh.js";import"./chartDataContext-Cpx_pVvf.js";import"./CategoricalChart-DeDf4oEQ.js";import"./CartesianAxis-CRxgDbos.js";import"./tags-1ets24TJ.js";import"./Layer-SwOfpa2j.js";import"./Text-DOnwSn6b.js";import"./ZIndexLayer-k2fyCudG.js";import"./Label-CSS3b677.js";import"./types-0SxcE29h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-B-OsD1AF.js";import"./Curve-CkppEGg3.js";import"./step-CMEBagM9.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CNCF7V8J.js";import"./dataEntryStyles-C0T4Q9jC.js";import"./ActivePoints-fBcp0A9q.js";import"./Dot-B-H3YTth.js";import"./activeStyles-CHr3ul7_.js";import"./Symbols-B0gCESyj.js";import"./symbol-GyXTtW4R.js";import"./ErrorBarContext-AVCmo4LK.js";import"./SetGraphicalItem-CU6KGWXI.js";import"./ActiveShapeUtils-CNZp0s79.js";import"./useEffectiveDataKey-RtPU85lU.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
