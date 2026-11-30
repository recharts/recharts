import{r as f,R as e}from"./iframe-DCEFe9RD.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-i6QZatNN.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BTJnuKlh.js";import{C as k}from"./ComposedChart-CKh0S26y.js";import{X as K}from"./XAxis-Dh01aYO6.js";import{L as v}from"./Legend-BNU0RAvZ.js";import{B as a}from"./Bar-lLP35vu-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCJCHL4U.js";import"./get-CjriyByo.js";import"./Label-2yaQ3wf-.js";import"./Text-JRGh9dBB.js";import"./ZIndexLayer-h_LpJE1w.js";import"./index-C1wvelz1.js";import"./index-aLo4InKV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B1VmFZi2.js";import"./redux-toolkit.esm-C2CGH8IU.js";import"./axisSelectors-ASFTPRoA.js";import"./diverging-C46jlwvg.js";import"./CartesianAxis-r3vUqIgQ.js";import"./Layer-B8xs5iP8.js";import"./types-B_wT6B8A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D91fE4R5.js";import"./index-Mq8agWn6.js";import"./index-CoBLRkhD.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-Bx6m789_.js";import"./index-CqeH6OiF.js";import"./fillDefinitions-DLGVR6nu.js";import"./CartesianChart-D9GKGATX.js";import"./chartDataContext-DAWe3a3F.js";import"./CategoricalChart-JPwozMpJ.js";import"./Symbols-oKkoNcZl.js";import"./symbol-lgpNUWhc.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BFoXKcmg.js";import"./uniqBy-DI99KRwV.js";import"./iteratee-Bh9sbruO.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-lOL7NVkJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BXz-FoHe.js";import"./useAnimationId-CIU2VcQU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DZCKH5FD.js";import"./tooltipContext-DtpQDrws.js";import"./ErrorBarContext-CZ9dHGO8.js";import"./activeStyles-DBmZ4PcW.js";import"./SetGraphicalItem-9--k9baN.js";import"./getZIndexFromUnknown-DbT3CFch.js";import"./useEffectiveDataKey-B-c66m59.js";import"./omit-CDzfth_j.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
