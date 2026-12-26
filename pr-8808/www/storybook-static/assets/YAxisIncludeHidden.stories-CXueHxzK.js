import{r as f,R as e}from"./iframe-DUD-uB4O.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BuUd8vo8.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-By1U0qNX.js";import{C as k}from"./ComposedChart-428HMojz.js";import{X as K}from"./XAxis-QLDst6nG.js";import{L as v}from"./Legend-DGd32R1n.js";import{B as a}from"./Bar-RCaN_Nrm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSszjBQZ.js";import"./get-DkFe6FfX.js";import"./Label-BuVy4LTn.js";import"./Text-Bfo8HTIY.js";import"./ZIndexLayer-BRpB44xV.js";import"./index-BMPecP8L.js";import"./index-CvG4uDLh.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DYJj_nYh.js";import"./redux-toolkit.esm-DZ-s9V6q.js";import"./axisSelectors-BpgwLVQE.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DySFUn8q.js";import"./tags-1ets24TJ.js";import"./Layer-CWfq21fP.js";import"./types-D3_8juNB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BXKCsoSc.js";import"./index-CbeJenP9.js";import"./index-DuQ01_ZY.js";import"./RechartsWrapper-CiLq18nN.js";import"./index-B5EPGDhz.js";import"./fillDefinitions-ysmdhbhN.js";import"./CartesianChart-Byikr6fL.js";import"./chartDataContext-CEKGOiEV.js";import"./CategoricalChart-CGSd-NC4.js";import"./Symbols-iQXRs5sJ.js";import"./symbol-CccxRP7F.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-M1Tct6J-.js";import"./Rectangle-BzpQH1gF.js";import"./useAnimationId-Cbyy9OHS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRoOc_bH.js";import"./tooltipContext-DHAfSJMl.js";import"./ErrorBarContext-CTlFw9iI.js";import"./activeRowSelectors-Cb4kR3vt.js";import"./activeStyles-B16YkE4u.js";import"./SetGraphicalItem-CdLfU8aC.js";import"./getZIndexFromUnknown-BWUVT2a3.js";import"./useEffectiveDataKey-CHB_Z3PO.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
