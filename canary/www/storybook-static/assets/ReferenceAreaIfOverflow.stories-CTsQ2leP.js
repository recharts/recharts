import{R as e}from"./iframe-BJqYs9KD.js";import{R as s}from"./zIndexSlice-Cfc5DjQx.js";import{C as p}from"./ComposedChart-CGefXOx-.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-Blkeqiw4.js";import{X as d}from"./XAxis-D0itBAqf.js";import{Y as l}from"./YAxis-D3Y-h_kt.js";import{R as h}from"./ReferenceArea-c-GApCrg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-rMU6JGvK.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BhKY8ifX.js";import"./index-DxINvD8Q.js";import"./index-C4unXbZ2.js";import"./RechartsWrapper-C2_7wUKT.js";import"./axisSelectors-8V0jxBjE.js";import"./polarAxisSelectors-CzO4HLr6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DJ0TDKfF.js";import"./index-CHuzT07H.js";import"./renderedTicksSlice-BS9P47a8.js";import"./index-BM7A8Uwf.js";import"./fillDefinitions-BBAU9Rs0.js";import"./CartesianChart-S_VePw7G.js";import"./chartDataContext-B1hGBz76.js";import"./CategoricalChart-BRk9L581.js";import"./CartesianAxis-BuSng7Ss.js";import"./tags-1ets24TJ.js";import"./Layer-C5oO7W6I.js";import"./Text-4_p9qnSa.js";import"./ZIndexLayer-BzGo66fh.js";import"./Label-vQls_-Wo.js";import"./types-DDowzU7b.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-sjzzaa_5.js";import"./useAnimationId-COfsNFIs.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
