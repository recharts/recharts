import{r as f,R as e}from"./iframe-BAilciex.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-dELoDLNe.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DagSSiT-.js";import{C as k}from"./ComposedChart-ChurZtSX.js";import{X as K}from"./XAxis-B9WkwPLf.js";import{L as v}from"./Legend-B3h_5KN6.js";import{B as a}from"./Bar-BbBxQo4R.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4_A0BeTs.js";import"./get-DkFe6FfX.js";import"./Label-BRWGHm4N.js";import"./Text-BAL9Oa3Y.js";import"./ZIndexLayer-B31eQkBx.js";import"./index-BTpHZZHI.js";import"./index-rt_BXmUi.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BWVFm6Y9.js";import"./redux-toolkit.esm-BbFboiwb.js";import"./axisSelectors-BIMdhP6o.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BWU9TioS.js";import"./tags-1ets24TJ.js";import"./Layer-h2utceO2.js";import"./types-C_jzl5sl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ZsSqWkMc.js";import"./index-rj494WGw.js";import"./index-2do9ICXy.js";import"./RechartsWrapper-Ch2bY16d.js";import"./index-B6N9NHmq.js";import"./fillDefinitions-GKwOxyJa.js";import"./CartesianChart-CnP5fDJA.js";import"./chartDataContext-BaZsxMlW.js";import"./CategoricalChart-DBX4V5HS.js";import"./Symbols-BqWtxczl.js";import"./symbol-BCMnP-XD.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C8M6KYbM.js";import"./Rectangle-D8REsg1a.js";import"./useAnimationId-u3kBmndQ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-TL72HLVZ.js";import"./tooltipContext-B5aPh9hF.js";import"./ErrorBarContext-Dmj3H5P6.js";import"./activeStyles-C2AfbbZK.js";import"./SetGraphicalItem-B3JqC3t7.js";import"./getZIndexFromUnknown-0U7jNlQk.js";import"./useEffectiveDataKey-Clr8vJ8w.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
