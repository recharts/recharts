import{R as e}from"./iframe-DUD-uB4O.js";import{R as m}from"./zIndexSlice-By1U0qNX.js";import{C as s}from"./ComposedChart-428HMojz.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-D06QvD92.js";import{X as f}from"./XAxis-QLDst6nG.js";import{Y as l}from"./YAxis-BuUd8vo8.js";import{R as d}from"./ReferenceDot-DsE7xkpH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSszjBQZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZ-s9V6q.js";import"./index-BMPecP8L.js";import"./index-CvG4uDLh.js";import"./RechartsWrapper-CiLq18nN.js";import"./axisSelectors-BpgwLVQE.js";import"./polarAxisSelectors-DYJj_nYh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CbeJenP9.js";import"./index-DuQ01_ZY.js";import"./renderedTicksSlice-BXKCsoSc.js";import"./index-B5EPGDhz.js";import"./fillDefinitions-ysmdhbhN.js";import"./CartesianChart-Byikr6fL.js";import"./chartDataContext-CEKGOiEV.js";import"./CategoricalChart-CGSd-NC4.js";import"./CartesianAxis-DySFUn8q.js";import"./tags-1ets24TJ.js";import"./Layer-CWfq21fP.js";import"./Text-Bfo8HTIY.js";import"./ZIndexLayer-BRpB44xV.js";import"./Label-BuVy4LTn.js";import"./types-D3_8juNB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-D1oU2GcF.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
