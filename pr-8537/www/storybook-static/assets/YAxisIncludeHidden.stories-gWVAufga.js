import{r as f,R as e}from"./iframe-yFxndowK.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CT_KQe7-.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BBIWN-GI.js";import{C as k}from"./ComposedChart-O2qiSKL6.js";import{X as K}from"./XAxis-Bu-3v3cL.js";import{L as v}from"./Legend-CaL8ONmQ.js";import{B as a}from"./Bar-tGEaLnDW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-W3OMmxod.js";import"./get-DleaNqK5.js";import"./Label-uHM-iDtn.js";import"./Text-CoXyO2pF.js";import"./ZIndexLayer-DLVFilzh.js";import"./index-DAPunmsO.js";import"./index-BLFldjyt.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DmfQnUKM.js";import"./redux-toolkit.esm-B7HtNu47.js";import"./axisSelectors-4hDmUW9A.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C4loAsQ6.js";import"./Layer-IjQ2Gg7z.js";import"./types-DfM4SGLD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cmb2WjEW.js";import"./index-DwKCI3nQ.js";import"./index-tBYA-U_2.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-COlhSi04.js";import"./index-2JF6q8ml.js";import"./fillDefinitions-Bu72MxTp.js";import"./CartesianChart-40N3rhwO.js";import"./chartDataContext-C0IICFYt.js";import"./CategoricalChart-Ba_3mGtM.js";import"./Symbols-D4tQZZo2.js";import"./symbol-Bl_0yEbX.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-BnmJifg4.js";import"./Rectangle-DbkJfeWK.js";import"./useAnimationId-CdBniuIs.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dc8EXbfO.js";import"./tooltipContext-B0rAkf9M.js";import"./ErrorBarContext-CqT2yI1P.js";import"./activeStyles-DWrYPpWR.js";import"./SetGraphicalItem-CzbkjPEY.js";import"./getZIndexFromUnknown-VwH-Ko8p.js";import"./useEffectiveDataKey-D0X-dGIu.js";import"./omit-BuqbADgR.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
