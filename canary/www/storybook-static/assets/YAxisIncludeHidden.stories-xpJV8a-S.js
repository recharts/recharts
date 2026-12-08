import{r as f,R as e}from"./iframe-CvifQDQa.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CJaX5UL8.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-74eU9NoM.js";import{C as k}from"./ComposedChart-B05SXfSm.js";import{X as K}from"./XAxis-oUSHurYG.js";import{L as v}from"./Legend-BfuenMjq.js";import{B as a}from"./Bar-q267mLhq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DvPHE4d3.js";import"./get-DleaNqK5.js";import"./Label-BF_MPhc4.js";import"./Text-g59fmG5K.js";import"./ZIndexLayer-B5w1Wv10.js";import"./index-CMpQ1vlw.js";import"./index-CrPCct7N.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-sRSZFFXk.js";import"./redux-toolkit.esm-E3yut_6-.js";import"./axisSelectors-DIsV9_Vo.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D0RV0HdP.js";import"./Layer-C6rakRxB.js";import"./types-BDNY6RKp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BfJFkb10.js";import"./index-Dp9n7DnG.js";import"./index-CB9zcqbk.js";import"./RechartsWrapper-BsWbf1kN.js";import"./index-BaZE-q13.js";import"./fillDefinitions-DYDI8_8a.js";import"./CartesianChart-BS1sWc5K.js";import"./chartDataContext-D61CwNQ4.js";import"./CategoricalChart-nDgxYejw.js";import"./Symbols-CulKfJwl.js";import"./symbol-DmU1Aifd.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-CxuIHReC.js";import"./Rectangle-CcywIyRQ.js";import"./useAnimationId-BBxDrCxb.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CloLlVOZ.js";import"./tooltipContext-DXCfUc7f.js";import"./ErrorBarContext-DdNKW845.js";import"./activeStyles-DGNWfWbg.js";import"./SetGraphicalItem-DAg0iXRd.js";import"./getZIndexFromUnknown-BtZXfoXA.js";import"./useEffectiveDataKey-Bgmku48_.js";import"./useZoomAwareAnimation-wbIrS5Yx.js";import"./omit-Bm9CEpLg.js";import"./isArguments-BTKMpaKc.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
