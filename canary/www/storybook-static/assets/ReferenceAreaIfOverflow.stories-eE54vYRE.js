import{R as e}from"./iframe-1EwxExYG.js";import{R as s}from"./zIndexSlice-CfzkqTYc.js";import{C as p}from"./ComposedChart-B_0Fa1W0.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-DUXhLu8w.js";import{X as d}from"./XAxis-Cqv4d4Rf.js";import{Y as l}from"./YAxis-BkejXiMU.js";import{R as h}from"./ReferenceArea-CJ9VAvHo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BOx579pB.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BySMXMQF.js";import"./index-DyQgmsap.js";import"./index-Dw5vzQ6z.js";import"./RechartsWrapper-BS79IF9X.js";import"./axisSelectors-DPmkpgGI.js";import"./polarAxisSelectors-DKlZp7oG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VXkJxkjw.js";import"./index-DgKx2zG7.js";import"./renderedTicksSlice-BTJxt3TW.js";import"./index-0Xawwcy8.js";import"./fillDefinitions-BCF3ieOA.js";import"./CartesianChart-Cqfi4l_c.js";import"./chartDataContext-Sh0f6IqM.js";import"./CategoricalChart-BRvAT8vI.js";import"./CartesianAxis-Ds_zISH2.js";import"./tags-1ets24TJ.js";import"./Layer-9ucCtfHL.js";import"./Text-Ci-cAyO3.js";import"./ZIndexLayer-DV9YueHF.js";import"./Label-BtYmWQnM.js";import"./types-BMC1dAen.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-BmlDbfZP.js";import"./useAnimationId-XILBT6Lg.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
