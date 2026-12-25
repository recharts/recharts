import{r as f,R as e}from"./iframe-CnoVd_8e.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-jpFlTFqg.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Zsyf6swR.js";import{C as k}from"./ComposedChart-BD3sdjm5.js";import{X as K}from"./XAxis-CY_C3YBd.js";import{L as v}from"./Legend-CNW13s3b.js";import{B as a}from"./Bar-8EI-x7tD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7nEj3Xv.js";import"./get-DkFe6FfX.js";import"./Label-POoquyfE.js";import"./Text-D50O3KIC.js";import"./ZIndexLayer-XYclabAE.js";import"./index-CAxsfznq.js";import"./index-B0TanY0E.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CQRc8i_v.js";import"./redux-toolkit.esm-DAu7biLL.js";import"./axisSelectors-DGvmxJ2s.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-u5isw9DY.js";import"./tags-1ets24TJ.js";import"./Layer-CqI3KvzE.js";import"./types-BgHvzLmR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-mGaxcpmH.js";import"./index-CnsImnS_.js";import"./index-JhRc-Dut.js";import"./RechartsWrapper-CrBt6PjW.js";import"./index-CHGYsvNW.js";import"./fillDefinitions-CEDcx9Jm.js";import"./CartesianChart-CeYrP8L5.js";import"./chartDataContext-DGDwMPv6.js";import"./CategoricalChart-BY9KjObd.js";import"./Symbols-ytnZ4V5N.js";import"./symbol-BuqHi4oJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Oq3eRI_q.js";import"./Rectangle-6QG1om1V.js";import"./useAnimationId-3kdzpKml.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DJOdCboD.js";import"./tooltipContext-DUlIkY4M.js";import"./ErrorBarContext-B66qZHVD.js";import"./activeStyles-BesdWYZG.js";import"./SetGraphicalItem-BjgLSmkp.js";import"./getZIndexFromUnknown-Cxp7adqR.js";import"./useEffectiveDataKey-G4F1w6ib.js";const Ee={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},be=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,be as __namedExportsOrder,Ee as default};
