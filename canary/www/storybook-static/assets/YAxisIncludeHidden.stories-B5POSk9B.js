import{r as f,R as e}from"./iframe-BLshPbUe.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D_wW-N1d.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DBHjarMw.js";import{C as k}from"./ComposedChart-B2MPJo8i.js";import{X as K}from"./XAxis-UEiETIgz.js";import{L as v}from"./Legend-B3PMWUhe.js";import{B as a}from"./Bar-DHjuvKY1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUxpMbBo.js";import"./get-DkFe6FfX.js";import"./Label-BX_3bX4M.js";import"./Text-BEhXQO_G.js";import"./ZIndexLayer-BzIiOppS.js";import"./index-DAHkcMbD.js";import"./index-7kK9BJ-G.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DG7qWJhz.js";import"./redux-toolkit.esm-BlE1bh-7.js";import"./axisSelectors-Bw8Rxqew.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-7FgrTZOG.js";import"./tags-1ets24TJ.js";import"./Layer-DEH8wEnT.js";import"./types-BdDtt8Do.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dk2yr3c4.js";import"./index-CB2lyroi.js";import"./index-BmVAm137.js";import"./RechartsWrapper-VGui9LlZ.js";import"./index-CVOaKp7R.js";import"./fillDefinitions-BXs9Z_mN.js";import"./CartesianChart-Bcotk8SQ.js";import"./chartDataContext-j8ZlabqU.js";import"./CategoricalChart-yDMIRz-F.js";import"./Symbols-BMCAUsH5.js";import"./symbol-BUQhU5n2.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DdGT_MXF.js";import"./Rectangle-C87siYCy.js";import"./useAnimationId-rLmIECDz.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DJPa055z.js";import"./tooltipContext-DDL9HOXS.js";import"./ErrorBarContext-YDAidhSF.js";import"./activeRowSelectors-CAkRZgN2.js";import"./activeStyles-R96R_Efz.js";import"./SetGraphicalItem-DvWpzov6.js";import"./getZIndexFromUnknown-Bx3SJTrR.js";import"./useEffectiveDataKey-J8un6go4.js";import"./zoomAnimationRegistry-BIesrxGp.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
