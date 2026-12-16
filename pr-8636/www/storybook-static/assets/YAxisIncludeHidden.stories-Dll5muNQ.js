import{r as f,R as e}from"./iframe-Dsf4R1hi.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D8Vg1jik.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-a35ZYKWU.js";import{C as k}from"./ComposedChart-CP-V0_Rj.js";import{X as K}from"./XAxis-GFcVOwYA.js";import{L as v}from"./Legend-DQqc6bhm.js";import{B as a}from"./Bar-Do7kwSpD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DKxul8E3.js";import"./get-DkFe6FfX.js";import"./Label-C__drpTz.js";import"./Text-svp2UwyZ.js";import"./ZIndexLayer-CWFzxXlQ.js";import"./index-CWOGwVQG.js";import"./index-BggrnqOE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cy2HG1QH.js";import"./redux-toolkit.esm-Bfwdv_rZ.js";import"./axisSelectors-B4NF4FwL.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-WlR_Etmx.js";import"./tags-1ets24TJ.js";import"./Layer-Dn7bSIgO.js";import"./types-strryqAR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DsCXVOHZ.js";import"./index-Bn0oCcIa.js";import"./index-JMu7Zzfv.js";import"./RechartsWrapper-BSmF3N5n.js";import"./index-DZg2zgug.js";import"./fillDefinitions-DxhV3RLp.js";import"./CartesianChart-DxAKwzeh.js";import"./chartDataContext-DS6bVlIy.js";import"./CategoricalChart-JhkThlb4.js";import"./Symbols-9U-snZh5.js";import"./symbol-DVIr4Ff8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-5361uwQc.js";import"./Rectangle-D9GWBJpK.js";import"./useAnimationId-cXl8wPCF.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BliNFkgc.js";import"./tooltipContext-CZW5IxQT.js";import"./ErrorBarContext-DRldiGGC.js";import"./activeStyles-CZGcldC2.js";import"./SetGraphicalItem-C32F-IcU.js";import"./getZIndexFromUnknown-C-p84AGA.js";import"./useEffectiveDataKey-BUYvxRNY.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
