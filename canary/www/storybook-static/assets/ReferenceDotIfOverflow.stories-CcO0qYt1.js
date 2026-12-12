import{R as e}from"./iframe-BqD3Cz8S.js";import{R as m}from"./zIndexSlice-BT736LKD.js";import{C as s}from"./ComposedChart-BwLxXBsu.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CF2_v7go.js";import{X as f}from"./XAxis-CvOJbXGo.js";import{Y as l}from"./YAxis-DzKJmZZp.js";import{R as d}from"./ReferenceDot-CW3eXnwz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Mr45pHNS.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DO9D7BNY.js";import"./index-u2O-U2Xr.js";import"./index-B27iQVil.js";import"./RechartsWrapper-4xxS5bJ0.js";import"./axisSelectors-CmVkt0mI.js";import"./polarAxisSelectors-HVCoTB7z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CypDg7ML.js";import"./index-B_bybSND.js";import"./renderedTicksSlice-DPWfFxKT.js";import"./index-CEGRpl4A.js";import"./fillDefinitions-7zB1LkLp.js";import"./CartesianChart-CC9aIdRz.js";import"./chartDataContext-lBal18WC.js";import"./CategoricalChart-2xeSgUqj.js";import"./CartesianAxis-DzfA8ijp.js";import"./tags-1ets24TJ.js";import"./Layer-CKuN6Fus.js";import"./Text-mt3nj6pY.js";import"./ZIndexLayer-UdrwQaYC.js";import"./Label-BAiFco2W.js";import"./types-CsNTLv8Z.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-D68BuMdz.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
