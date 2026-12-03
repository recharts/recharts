import{R as e}from"./iframe-DOiK2aPI.js";import{R as s}from"./zIndexSlice-By14QTQN.js";import{C as p}from"./ComposedChart-FE1pEU3E.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-SKGTVnNM.js";import{X as d}from"./XAxis-__zCfcwC.js";import{Y as l}from"./YAxis-BWHAxRmf.js";import{R as h}from"./ReferenceArea-BlYkeOPR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-puZZcn8z.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BkNLaEqt.js";import"./index-a6zC5OwM.js";import"./index-VwKEcnBk.js";import"./RechartsWrapper-CXmxJ01Y.js";import"./axisSelectors-VDqjMCQk.js";import"./polarAxisSelectors-BWCQx1Pb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-NPX7j2Zh.js";import"./index-qnKRFQGB.js";import"./index-CDBP0q5u.js";import"./renderedTicksSlice-Cy7BrhpN.js";import"./index-BkEDgzZL.js";import"./fillDefinitions-NOYTCYdM.js";import"./CartesianChart-CDA2w9kd.js";import"./chartDataContext-PiLdeGcB.js";import"./CategoricalChart-DV2liegb.js";import"./CartesianAxis-CPqN59iq.js";import"./Layer-D3q8lgri.js";import"./Text-DHER5hyi.js";import"./ZIndexLayer-DGfPxYSf.js";import"./Label-BkSLrTd_.js";import"./types-DOOZrly5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Rectangle-BAOgLDK1.js";import"./useAnimationId-CIshetnU.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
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
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
