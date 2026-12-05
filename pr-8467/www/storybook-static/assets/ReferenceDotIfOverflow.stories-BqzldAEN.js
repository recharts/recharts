import{R as e}from"./iframe-BSTtRxJK.js";import{R as m}from"./zIndexSlice-CV15-643.js";import{C as s}from"./ComposedChart-CG4FTi7b.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DgR8LMzE.js";import{X as f}from"./XAxis-DhuSp2wQ.js";import{Y as l}from"./YAxis-CJE9mxMX.js";import{R as d}from"./ReferenceDot-DHI6Gt91.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bsg2pl_i.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-dzKSh3dW.js";import"./index-9y9gPcP9.js";import"./index-C-7w-_xv.js";import"./RechartsWrapper-DfSP7r7W.js";import"./axisSelectors-3Y9VAkH9.js";import"./polarAxisSelectors-BOQhpO9C.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Cql3Bal8.js";import"./index-B0mLPMVb.js";import"./index-L1W3Bqd8.js";import"./renderedTicksSlice-Bm4h7iVn.js";import"./index-CdLu5d9M.js";import"./fillDefinitions-ByXbX5oz.js";import"./CartesianChart-DCNX332J.js";import"./chartDataContext-ClipXWr2.js";import"./CategoricalChart-DFf3XETw.js";import"./CartesianAxis-C_HUNIWl.js";import"./Layer-e2Tqphby.js";import"./Text-CJFKIGoI.js";import"./ZIndexLayer-DhjW89O3.js";import"./Label-PQu3kGKW.js";import"./types-DCKKfpGp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-Ci0Wr1QO.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
