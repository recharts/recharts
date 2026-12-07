import{R as e}from"./iframe-DhLkIINr.js";import{R as s}from"./zIndexSlice-CRW6kUDG.js";import{C as p}from"./ComposedChart-CWjKNkwz.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-Cb4hQl_w.js";import{X as d}from"./XAxis-Bhn70JOW.js";import{Y as l}from"./YAxis-CfoZdO_m.js";import{R as h}from"./ReferenceArea-C9Ck5CfY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CjZjtw0M.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-EWBb2bDZ.js";import"./index-BE7rigoo.js";import"./index-BkAlU_WQ.js";import"./RechartsWrapper-zCb-Z1Mr.js";import"./axisSelectors-DU5b2af2.js";import"./polarAxisSelectors-B1ukqLQV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DwIlL0zZ.js";import"./index-Cuwgaq-N.js";import"./index-CAYdN67n.js";import"./renderedTicksSlice-BhMguaYi.js";import"./index-D7D7vWUP.js";import"./fillDefinitions-BxXPVjVn.js";import"./CartesianChart-DXPM1F2A.js";import"./chartDataContext-BzBv3BD9.js";import"./CategoricalChart-CnkE9Cro.js";import"./CartesianAxis-Bh3d9Lh0.js";import"./Layer-D3pC06bl.js";import"./Text-KIsFrPBE.js";import"./ZIndexLayer-BvkxdUWX.js";import"./Label-C7mlgAOB.js";import"./types-W_oE5NIh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Rectangle-B5uIW9PX.js";import"./useAnimationId-DDNjxJC8.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
