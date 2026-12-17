import{R as e}from"./iframe-DKfWmdvi.js";import{R as s}from"./zIndexSlice-CUnOPIRJ.js";import{C as p}from"./ComposedChart-DUa7ZDmI.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-wMtbvKA7.js";import{X as d}from"./XAxis-BvkJAfc3.js";import{Y as l}from"./YAxis-CjiGBGGD.js";import{R as h}from"./ReferenceArea-BKAh0-88.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CFn7k3XP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C5UdRQZV.js";import"./index-ZcXpjde9.js";import"./index-I412K3th.js";import"./RechartsWrapper-oqs0oavw.js";import"./axisSelectors-C4CzJMJd.js";import"./polarAxisSelectors-Da2PlsFL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CE7KIYsb.js";import"./index-C63ad0el.js";import"./renderedTicksSlice-mH_Zw1GV.js";import"./index-rCATuMua.js";import"./fillDefinitions-CsyY_oWS.js";import"./CartesianChart-J913Km0a.js";import"./chartDataContext-BhQBiokU.js";import"./CategoricalChart-tBHSxtRi.js";import"./CartesianAxis-DtKFrelA.js";import"./tags-1ets24TJ.js";import"./Layer-C6bs_452.js";import"./Text-BwZhCItz.js";import"./ZIndexLayer-MTGwGPCS.js";import"./Label-D1XJ3xSM.js";import"./types-Cgzs9cHB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-9D7JmBif.js";import"./useAnimationId-B6Q34_4G.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
