import{r as f,R as e}from"./iframe-BQQ7LNjA.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-_I0SbhRc.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CueNK9fB.js";import{C as k}from"./ComposedChart-C_dkY6xY.js";import{X as K}from"./XAxis-BIMytAqG.js";import{L as v}from"./Legend-DF239mcy.js";import{B as a}from"./Bar-C92jceFd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BnlUmQ4I.js";import"./get-DkFe6FfX.js";import"./Label-Dn_-aLpZ.js";import"./Text-DY78xTpT.js";import"./ZIndexLayer-sQT3Y6f5.js";import"./index-6h_j41Pu.js";import"./index-D9uz8lPP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BMWQkbg0.js";import"./redux-toolkit.esm-B1tPIn1-.js";import"./axisSelectors-BleP32No.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CGi_YZVb.js";import"./tags-1ets24TJ.js";import"./Layer-Ddu8IsEk.js";import"./types-JVo7rChH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BFpzEVQb.js";import"./index-Bz5vaEY2.js";import"./index-Duoc_xYS.js";import"./RechartsWrapper-DLyxZj-Y.js";import"./index-DHx9KkVz.js";import"./fillDefinitions-ROnTBAQw.js";import"./CartesianChart-BGeV8UIH.js";import"./chartDataContext-CpnXRca9.js";import"./CategoricalChart-BqOqzNwJ.js";import"./Symbols-B3M6LaMv.js";import"./symbol-CguISrem.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Dxzvhhll.js";import"./Rectangle-BE6pZ-O9.js";import"./useAnimationId-C-AyJ6kT.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-kCWf-9Tb.js";import"./tooltipContext-Da3kpEfF.js";import"./ErrorBarContext-Blo8AB6b.js";import"./activeStyles-yrPlThZi.js";import"./SetGraphicalItem-hieNMezS.js";import"./getZIndexFromUnknown-CsgzqVWH.js";import"./useEffectiveDataKey-VojwkpE5.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
