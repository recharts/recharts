import{R as e}from"./iframe-C6rtdvrr.js";import{R as m}from"./zIndexSlice-CAtbq6kZ.js";import{C as s}from"./ComposedChart-BOAKUJpE.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BfA4po1L.js";import{X as f}from"./XAxis-DQIG-gZJ.js";import{Y as l}from"./YAxis-DuQ0HEAf.js";import{R as d}from"./ReferenceDot-C8rWykvr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_TYd-U8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BJJWI0fs.js";import"./index-C-3Q-qhz.js";import"./index-DRIVojrj.js";import"./RechartsWrapper-C6iFmszv.js";import"./axisSelectors-C__LBaES.js";import"./polarAxisSelectors-_YbKHbOK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-MNt2Kaw9.js";import"./index-BpDtn1Ab.js";import"./renderedTicksSlice-C4i5u1o2.js";import"./index-DX7c2QvY.js";import"./fillDefinitions-D9Y3d7U0.js";import"./CartesianChart-BGXm9iJ5.js";import"./chartDataContext-Cy2bhdzf.js";import"./CategoricalChart-Dq6d53PN.js";import"./CartesianAxis-Bbz9fwX8.js";import"./tags-1ets24TJ.js";import"./Layer-Difq_HEb.js";import"./Text-D-G6hgQz.js";import"./ZIndexLayer-Cwjfm-Td.js";import"./Label-D8OibOcd.js";import"./types-BYFbzAZG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-C1VocsLl.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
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
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
