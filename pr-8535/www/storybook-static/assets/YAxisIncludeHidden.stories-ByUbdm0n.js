import{r as f,R as e}from"./iframe-Duadgy9c.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-B26dJ3W0.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-YHdPWa9w.js";import{C as k}from"./ComposedChart-Cr0K6mYb.js";import{X as K}from"./XAxis-DmA6oJYl.js";import{L as v}from"./Legend-DYfRkFWW.js";import{B as a}from"./Bar-vQBl0EbK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BSpXD4j9.js";import"./get-DleaNqK5.js";import"./Label-DrrbQ9Xt.js";import"./Text-B0bNrRmT.js";import"./ZIndexLayer-DY_BdW3X.js";import"./index-DsC9h8b6.js";import"./index-Jcz6kq28.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BlToL2c4.js";import"./redux-toolkit.esm-CkK4qGpA.js";import"./axisSelectors-DIbPO2e0.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BWGy6psR.js";import"./Layer-TtE_hWzj.js";import"./types-kQh3k8Ci.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-bNvKWVUW.js";import"./index-BDbIJgRO.js";import"./index-OFZZUq-6.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-CixAe_6G.js";import"./index-C3FiRBfF.js";import"./fillDefinitions-C6HgwBxT.js";import"./CartesianChart-Dt1f-FZ7.js";import"./chartDataContext-CCGeQZby.js";import"./CategoricalChart-D7ydXVNb.js";import"./Symbols-72MNJRq_.js";import"./symbol-XB7btxz8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-k1rJNBZr.js";import"./Rectangle-DSTj7zXg.js";import"./useAnimationId-CZ4aGbd6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DPbkBMae.js";import"./tooltipContext-Cl30_5G4.js";import"./ErrorBarContext-B6-Jun_Z.js";import"./activeStyles-CKyQssgK.js";import"./SetGraphicalItem-Buw32p1P.js";import"./getZIndexFromUnknown-Md601eU-.js";import"./useEffectiveDataKey-B-Wt_SqC.js";import"./omit-DTiYRn79.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
