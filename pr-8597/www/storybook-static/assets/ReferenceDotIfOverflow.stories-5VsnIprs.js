import{R as e}from"./iframe-Coh2daSF.js";import{R as m}from"./zIndexSlice-CTLgbOx6.js";import{C as s}from"./ComposedChart-Dsfz1IlF.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-B6m_QrrG.js";import{X as f}from"./XAxis-CKiMWaea.js";import{Y as l}from"./YAxis-Db2hBpla.js";import{R as d}from"./ReferenceDot-CvI3O944.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CNkz4q-Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B4f-Bf_D.js";import"./index-CaEEjYO8.js";import"./index-BU-uV1-i.js";import"./RechartsWrapper--R8UUSkf.js";import"./axisSelectors-CcSSoEnm.js";import"./polarAxisSelectors-C-PPvHM4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-ChPDgilY.js";import"./index-D5ZLIUCc.js";import"./renderedTicksSlice-DB3aPB9s.js";import"./index-BE1XMJXq.js";import"./fillDefinitions-B4BnHVAu.js";import"./CartesianChart-_9LUC2wB.js";import"./chartDataContext-X4s7SDTi.js";import"./CategoricalChart-C04tMoOL.js";import"./CartesianAxis-B1L2lcsS.js";import"./tags-1ets24TJ.js";import"./Layer-BbW8LBgd.js";import"./Text-C6Yz5blP.js";import"./ZIndexLayer-J7jvdPQ_.js";import"./Label-CYnOQcQw.js";import"./types-C0CyjA0L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-BuAMXy92.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
