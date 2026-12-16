import{R as e}from"./iframe-CZyZ8wS_.js";import{R as s}from"./zIndexSlice-BZ7ZFN1r.js";import{C as p}from"./ComposedChart-DYc9H6j0.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-C4cQjquW.js";import{X as d}from"./XAxis-D884mzYD.js";import{Y as l}from"./YAxis-dzogw_Yg.js";import{R as h}from"./ReferenceArea-CoIi6c1U.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BB8o3ad9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CnmxjWJn.js";import"./index-CQlVf-sf.js";import"./index-DFKakMJO.js";import"./RechartsWrapper-Bn9QTvVu.js";import"./axisSelectors-cf5IMLqy.js";import"./polarAxisSelectors-_zBnptol.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BUeMGgY9.js";import"./index-CZz26Es_.js";import"./renderedTicksSlice-Bm6dR8G8.js";import"./index-BDv1Z9K1.js";import"./fillDefinitions-C5it9Ow4.js";import"./CartesianChart-CAKMIq4G.js";import"./chartDataContext-DkSBIlVR.js";import"./CategoricalChart-BeppuVs7.js";import"./CartesianAxis-CU0a9-k6.js";import"./tags-1ets24TJ.js";import"./Layer-D-7INz5M.js";import"./Text-ni5_IXoL.js";import"./ZIndexLayer-6qNU_XYv.js";import"./Label-BaVxptQl.js";import"./types-BpRVUJRP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-BhLcpfkQ.js";import"./useAnimationId-Wv5vnsnN.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
