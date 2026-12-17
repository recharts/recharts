import{r as f,R as e}from"./iframe-C_ZUne4V.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-COvp4J-4.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-ByAxs1Yb.js";import{C as k}from"./ComposedChart-CEuTKruJ.js";import{X as K}from"./XAxis-KYJyRJ9V.js";import{L as v}from"./Legend-kjlJEB9q.js";import{B as a}from"./Bar-CDmAA0x2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRFHphrT.js";import"./get-DkFe6FfX.js";import"./Label-DABxAoYM.js";import"./Text-DGJQ_Huo.js";import"./ZIndexLayer-BB9Eb-qs.js";import"./index-a0zwYhLC.js";import"./index--p-T6IM2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BRku_jks.js";import"./redux-toolkit.esm-DVtzO5Sm.js";import"./axisSelectors-CNgyiH1g.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-dXL7UU3D.js";import"./tags-1ets24TJ.js";import"./Layer-qUe5c4Pw.js";import"./types-C8emQewL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BHG_3LuD.js";import"./index-CocGB4Zy.js";import"./index-COJ8zEZY.js";import"./RechartsWrapper-C7Q7BuWb.js";import"./index-CDhpWuVq.js";import"./fillDefinitions-qnoIK05q.js";import"./CartesianChart-D8Cu5wcr.js";import"./chartDataContext-BP29Nc8l.js";import"./CategoricalChart-XpZF_hg5.js";import"./Symbols-CtgLBLpj.js";import"./symbol-8THK6fzq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-JN573F-v.js";import"./Rectangle-Z4o8xtHg.js";import"./useAnimationId-8B_SvI0K.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C6Hg8XVC.js";import"./tooltipContext-Cp7J_7ix.js";import"./ErrorBarContext-DsVssA69.js";import"./activeStyles-9gEEK7mz.js";import"./SetGraphicalItem-DMQfeoRH.js";import"./getZIndexFromUnknown-BmIdX_Ns.js";import"./useEffectiveDataKey-BAw5iZDT.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
