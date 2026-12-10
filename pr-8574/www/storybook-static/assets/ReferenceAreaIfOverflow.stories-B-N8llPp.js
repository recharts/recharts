import{R as e}from"./iframe-w9uUcoNk.js";import{R as s}from"./zIndexSlice-UMGhMU1y.js";import{C as p}from"./ComposedChart-DYvrn4-x.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-DE5Io0SD.js";import{X as d}from"./XAxis-DrqBYEFb.js";import{Y as l}from"./YAxis-3Bp_p2j-.js";import{R as h}from"./ReferenceArea-WEHJS9-g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BO6DRmFD.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm--0GDSADe.js";import"./index-B4KylwHn.js";import"./index-DRTo_VhI.js";import"./RechartsWrapper-I8DBOn1k.js";import"./axisSelectors-CrWcjGnA.js";import"./polarAxisSelectors-CCbDytFC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY7fEEMt.js";import"./index-DOCQc40c.js";import"./renderedTicksSlice-B_N4tGjj.js";import"./index-CzvtJJxi.js";import"./fillDefinitions-CZ-PqotW.js";import"./CartesianChart-DdhGzr2z.js";import"./chartDataContext-BlBgw-tK.js";import"./CategoricalChart-DFq0i0FX.js";import"./CartesianAxis-i5K-rFLi.js";import"./tags-1ets24TJ.js";import"./Layer-CWCH9YSe.js";import"./Text-DY3fR77E.js";import"./ZIndexLayer-Cf9xMtBD.js";import"./Label-OnY-iEki.js";import"./types-5fzqhFQ4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-4itR3b8w.js";import"./useAnimationId-AW786eAu.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
