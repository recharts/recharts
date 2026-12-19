import{R as e}from"./iframe-DZpUwiiX.js";import{R as a}from"./zIndexSlice-D1G5U0YB.js";import{C as p}from"./ComposedChart-BlUxbuo8.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DSAzC_Rn.js";import{X as f}from"./XAxis-C6oEuGzD.js";import{Y as l}from"./YAxis-Bv-cLVIx.js";import{L as d}from"./Line-Csa6sU7y.js";import{R as h}from"./ReferenceLine-C4FYrYAc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DaQvfI7T.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bz0_Uik0.js";import"./index-Dr59-aMA.js";import"./index-eXjGUTLU.js";import"./RechartsWrapper-x8LUKMX3.js";import"./axisSelectors-yo20hM47.js";import"./polarAxisSelectors-BJ6iZzvp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bo3RxlIq.js";import"./index-CTV91YrD.js";import"./renderedTicksSlice-6ZGSAN2A.js";import"./index-DBXLh1jY.js";import"./fillDefinitions-RoO6JduD.js";import"./CartesianChart-DImwJWCK.js";import"./chartDataContext-CkX02b1m.js";import"./CategoricalChart-CC7E9wEI.js";import"./CartesianAxis-Bpbkunph.js";import"./tags-1ets24TJ.js";import"./Layer-Bgie4YUn.js";import"./Text-B5LsehR4.js";import"./ZIndexLayer-DQzrqEWj.js";import"./Label-AYUpel7D.js";import"./types-C7qjYxtV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-Cu2rRZYu.js";import"./dataEntryStyles-B3H5AzkQ.js";import"./Curve-BuwJYf5b.js";import"./step-B0aUtA-5.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B0JER8pU.js";import"./ActivePoints-DRMFw6iN.js";import"./Dot-B-zY8Ppb.js";import"./Symbols-NZZXHEhX.js";import"./symbol-BgDJD8pa.js";import"./activeStyles-qRNo8i_L.js";import"./ErrorBarContext-D-Z4Yiti.js";import"./SetGraphicalItem-neWahidy.js";import"./ActiveShapeUtils-DHKXIA4d.js";import"./useEffectiveDataKey-BJ09KQLU.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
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
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
