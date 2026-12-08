import{r as f,R as e}from"./iframe-raGBzh-L.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DfkVrK7k.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C0oaDPL-.js";import{C as k}from"./ComposedChart-C_idlUrj.js";import{X as K}from"./XAxis-BZFED1oo.js";import{L as v}from"./Legend-2_i7uxzj.js";import{B as a}from"./Bar-DTmiITXQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVI0auT5.js";import"./get-cmkoey9f.js";import"./Label-DVeepFzi.js";import"./Text-DBKGdk38.js";import"./ZIndexLayer-BIVVcqlG.js";import"./index-C1uzBziJ.js";import"./index-DggPupuN.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CIUYHwbg.js";import"./redux-toolkit.esm-DJTslpoD.js";import"./axisSelectors-DgwfZSvj.js";import"./diverging-S8zE0voS.js";import"./CartesianAxis-0gY6JpUI.js";import"./Layer-B6WQLcpY.js";import"./types-H3-f9occ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BZWDYysB.js";import"./index-Dd6bDk-r.js";import"./index-DIbkuxWc.js";import"./RechartsWrapper-BfN99Ne3.js";import"./index-C6A7vynH.js";import"./fillDefinitions-C3F18-Zf.js";import"./CartesianChart-N4ReBtJN.js";import"./chartDataContext-CAtQJpk9.js";import"./CategoricalChart-B6XOMJ4S.js";import"./Symbols-D7kgcaqk.js";import"./symbol-C0j4LRFR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-2gi9EDjI.js";import"./uniqBy-DENVXMl1.js";import"./iteratee-t89SGzvU.js";import"./isArguments-Mejp5OHE.js";import"./dataEntryStyles-pRq4IkFK.js";import"./Rectangle-CpwWo2Br.js";import"./useAnimationId-CTAeaSkg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DjHGBWEG.js";import"./tooltipContext-ChkVneNk.js";import"./ErrorBarContext-BskVPR9k.js";import"./activeStyles-BQ2lf2EC.js";import"./SetGraphicalItem-ClJdS_Wd.js";import"./getZIndexFromUnknown-CfFNHHeh.js";import"./useEffectiveDataKey-CXEZsUzz.js";import"./useZoomAwareAnimation-DmMoi4P3.js";import"./omit-B7C-UY9q.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
