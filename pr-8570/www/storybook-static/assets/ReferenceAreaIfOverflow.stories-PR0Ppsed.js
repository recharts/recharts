import{R as e}from"./iframe-DTXXVZs5.js";import{R as s}from"./zIndexSlice-DtenBKRE.js";import{C as p}from"./ComposedChart-DVGkh-R-.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-CF9oO_AD.js";import{X as d}from"./XAxis-BPNFWFdg.js";import{Y as l}from"./YAxis-DMMkOgu2.js";import{R as h}from"./ReferenceArea-Cml4hm46.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_wNRds0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-nYxJWCKn.js";import"./index-CnnZDVMD.js";import"./index-DGXyp3r_.js";import"./RechartsWrapper-D-oC1LKe.js";import"./axisSelectors-HTthLoVv.js";import"./polarAxisSelectors-BQT7u7iR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BbJ3KrNw.js";import"./index-CJo8P_Ps.js";import"./renderedTicksSlice-C0NYYfic.js";import"./index-Dvk_R3V3.js";import"./fillDefinitions-CAYQbN16.js";import"./CartesianChart-5mNcY8p9.js";import"./chartDataContext-DRnnwpaG.js";import"./CategoricalChart-CCz_6zXM.js";import"./CartesianAxis-CemvWmIW.js";import"./tags-1ets24TJ.js";import"./Layer-DYVSIZ4I.js";import"./Text-BTHZrmRO.js";import"./ZIndexLayer-gdXZQ3uN.js";import"./Label-BRgEE09r.js";import"./types-aWZjAJD2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-BIEpiE-5.js";import"./useAnimationId-BusTovL3.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
