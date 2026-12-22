import{R as e}from"./iframe-DCVTFYX_.js";import{R as m}from"./zIndexSlice-BGW7ELz4.js";import{C as s}from"./ComposedChart-BW9Nz9rN.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BdRKRN4s.js";import{X as f}from"./XAxis-B0Hs5FVf.js";import{Y as l}from"./YAxis-CkUSjgth.js";import{R as d}from"./ReferenceDot-Cy7hBeSf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D4YZDvsh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-GaI_7wGt.js";import"./index-CydQ8SA1.js";import"./index-DDM0-uz0.js";import"./RechartsWrapper-DKWj7cOh.js";import"./axisSelectors-DQdNc5Ep.js";import"./polarAxisSelectors-DHy8mAKM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D5MxPDZI.js";import"./index-IM1f3JEB.js";import"./renderedTicksSlice-CtoriLfj.js";import"./index-CFPSPo6u.js";import"./fillDefinitions-D6ib6rmC.js";import"./CartesianChart-RtP0XheY.js";import"./chartDataContext-zOl_1KDK.js";import"./CategoricalChart-GGy14c_q.js";import"./CartesianAxis-DSv7ghDs.js";import"./tags-1ets24TJ.js";import"./Layer-Cq90MSfn.js";import"./Text-DU35r4FW.js";import"./ZIndexLayer-Cwvl0H9i.js";import"./Label-DycR5tST.js";import"./types-ftZUL_0K.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-DIgE5-7w.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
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
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
