import{r as f,R as e}from"./iframe-270o8fRF.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-C_g3Bt-s.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-8CmFnx-v.js";import{C as k}from"./ComposedChart-Kx7WYrZw.js";import{X as K}from"./XAxis-DJFDqFXl.js";import{L as v}from"./Legend-CSNbKgRV.js";import{B as a}from"./Bar-BJTpOhmk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CjLv_mo_.js";import"./get-DkFe6FfX.js";import"./Label-DOzauIyW.js";import"./Text-DPdZ8_YB.js";import"./ZIndexLayer-BgdQOZcl.js";import"./index-Cg4DUcLA.js";import"./index-DMBuWWFU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BOeLI5I6.js";import"./redux-toolkit.esm-C_Za_naH.js";import"./axisSelectors-BHb8LXr8.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D43J3HTu.js";import"./tags-1ets24TJ.js";import"./Layer-WXMbdtW-.js";import"./types-DLlGyLV-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C_BJymPs.js";import"./index-DZg1f8yJ.js";import"./index-BIWZ481s.js";import"./RechartsWrapper-BDP0j2r9.js";import"./index-EjjQEn7K.js";import"./fillDefinitions-eQ9outAy.js";import"./CartesianChart-COOEt3_X.js";import"./chartDataContext-CENL9rBJ.js";import"./CategoricalChart-BN00J4LX.js";import"./Symbols-BZQVX96D.js";import"./symbol-BKW1wqsQ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-dMse4r3n.js";import"./Rectangle-BhyhM9g7.js";import"./useAnimationId-D-_tUqe3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-iMnBXZ_G.js";import"./tooltipContext-dBrEwP2v.js";import"./ErrorBarContext-B37ddQSZ.js";import"./activeStyles-DczMtoVN.js";import"./SetGraphicalItem-Cjw1vAFu.js";import"./getZIndexFromUnknown-C6rNw-XT.js";import"./useEffectiveDataKey-Buclxaca.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
