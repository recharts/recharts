import{r as f,R as e}from"./iframe-BruR2BgF.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-t7Ww8OTd.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CA0LK5r9.js";import{C as k}from"./ComposedChart-TD0y7I5L.js";import{X as K}from"./XAxis-CRUoSPej.js";import{L as v}from"./Legend-oXHdDXFz.js";import{B as a}from"./Bar-DTHWY0wq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BGosBEfX.js";import"./get-DkFe6FfX.js";import"./Label-BK7bFza8.js";import"./Text-D7WJ7Kp4.js";import"./ZIndexLayer-CaMqKB78.js";import"./index-Ce_PpaE8.js";import"./index-DePYXkMI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CoYJaVSJ.js";import"./redux-toolkit.esm-DVAGts0s.js";import"./axisSelectors-DMdyIrfX.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bt7RD8NX.js";import"./tags-1ets24TJ.js";import"./Layer-b0mqLnmf.js";import"./types-Dmepnu-W.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B7ZYm1TE.js";import"./index-CX1CxPEL.js";import"./index-BFx3_oUP.js";import"./RechartsWrapper-B_RWZrDZ.js";import"./index-BlQmulsN.js";import"./fillDefinitions-DlUTN5c2.js";import"./CartesianChart-DJHvKHNH.js";import"./chartDataContext-BK_q-vYN.js";import"./CategoricalChart-DohTEfAs.js";import"./Symbols-CSLdT_F5.js";import"./symbol-DdFwJHM5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C9Y2gEcv.js";import"./Rectangle-Z4MdDYFZ.js";import"./useAnimationId-yakYE91a.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Du7CRunc.js";import"./tooltipContext-Dwjfhd8T.js";import"./ErrorBarContext-CTTr5Lzm.js";import"./activeStyles-BjtuPLPI.js";import"./SetGraphicalItem-_Odk-GXd.js";import"./getZIndexFromUnknown-CMeS8PiV.js";import"./useEffectiveDataKey-CZ_ZhXpt.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
