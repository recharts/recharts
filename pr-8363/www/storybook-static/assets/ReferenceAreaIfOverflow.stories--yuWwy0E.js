import{R as e}from"./iframe-CRrtfLb2.js";import{R as s}from"./zIndexSlice-DTennfb0.js";import{C as p}from"./ComposedChart-CMQRHV5q.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-2p0l8dr8.js";import{X as d}from"./XAxis-C2XqqMvF.js";import{Y as l}from"./YAxis-BuPeFTcG.js";import{R as h}from"./ReferenceArea-um7YhIzv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CZliy3Eh.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CBmRjKgy.js";import"./index-BWgMsIID.js";import"./index-B86t54Lb.js";import"./RechartsWrapper-BkrK1w_b.js";import"./axisSelectors-BbN-aiTN.js";import"./polarAxisSelectors-T7pm0ai7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJ9xiaff.js";import"./index-BXaRdbp6.js";import"./index-B2xiNQZx.js";import"./renderedTicksSlice-BI2r8plP.js";import"./index-CEtFUDdL.js";import"./fillDefinitions-B31WjzfM.js";import"./CartesianChart-Dr5R05_5.js";import"./chartDataContext-DBrzHQCk.js";import"./CategoricalChart-AheZGmKc.js";import"./CartesianAxis-BWyYVp5_.js";import"./Layer-DX22OSDY.js";import"./Text-B9Feafql.js";import"./ZIndexLayer-CzeZzYU2.js";import"./Label-D_JyEHev.js";import"./types-LHbqd5Q6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Rectangle-CfZiWsmZ.js";import"./useAnimationId-sW8ssOqG.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
