import{r as f,R as e}from"./iframe-CK6J3DkB.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CL_ooGzj.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CDU2g-J8.js";import{C as k}from"./ComposedChart-CFkq0t6m.js";import{X as K}from"./XAxis-Dq_2p1Sm.js";import{L as v}from"./Legend-CETrytKR.js";import{B as a}from"./Bar-BXwVJEEa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvi7PCRd.js";import"./get-DkFe6FfX.js";import"./Label-CEQH-NTy.js";import"./Text-D9xnruMQ.js";import"./ZIndexLayer-NTSiUcO9.js";import"./index-C2Hxn2WF.js";import"./index-DFIOV45B.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dyb3PDap.js";import"./redux-toolkit.esm-r6Bt4QIf.js";import"./axisSelectors-NPoY8o7t.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis--W5N3-WJ.js";import"./tags-1ets24TJ.js";import"./Layer--cx2b8LL.js";import"./types-T1FRzLLj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D34KxqIF.js";import"./index-D6oCB_qg.js";import"./index-Coc82TAL.js";import"./RechartsWrapper-8mHwza0p.js";import"./index-B2e2fhts.js";import"./fillDefinitions-nOnxqWQt.js";import"./CartesianChart-xeQb9qNC.js";import"./chartDataContext-YbukMX8X.js";import"./CategoricalChart-K7Dl-cVC.js";import"./Symbols-Edskb8L2.js";import"./symbol-DsHcTQ77.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-SS_MKm9G.js";import"./Rectangle-BGV4tKwu.js";import"./useAnimationId-k-btf-5V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dg70uLyi.js";import"./tooltipContext-YVPkPxmM.js";import"./ErrorBarContext-DlLQUbhU.js";import"./activeStyles-D5flR2ro.js";import"./SetGraphicalItem-B9_5dUVx.js";import"./getZIndexFromUnknown-BH9Amq-b.js";import"./useEffectiveDataKey-B39MIBbM.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
