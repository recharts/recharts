import{r as f,R as e}from"./iframe-Csh2hebI.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DRE7c8rc.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-i3BjWj5T.js";import{C as k}from"./ComposedChart-CbfisODn.js";import{X as K}from"./XAxis-Dc47MH4c.js";import{L as v}from"./Legend-DxpYdhhD.js";import{B as a}from"./Bar-Bg0vvXr7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BYG2R4-X.js";import"./get-DkFe6FfX.js";import"./Label-BsRiHCho.js";import"./Text-CMl7MdJ2.js";import"./ZIndexLayer-Blp17-dS.js";import"./index-DBFhoFHU.js";import"./index-jtJa743l.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B40bPghv.js";import"./redux-toolkit.esm-B4jwP1ga.js";import"./axisSelectors-C39xnWX_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DoLb5vC5.js";import"./tags-1ets24TJ.js";import"./Layer-CXBW94ue.js";import"./types-DJ0JcTQ6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B87m21uZ.js";import"./index-D74CJEtD.js";import"./index-BY_L_qiX.js";import"./RechartsWrapper-BBKTThCI.js";import"./index-CSqi8GqJ.js";import"./fillDefinitions-DfrF0cfB.js";import"./CartesianChart-BdoL9iSo.js";import"./chartDataContext-D1_wqnL2.js";import"./CategoricalChart-C4_Oi4s6.js";import"./Symbols-C4E3cPOA.js";import"./symbol-BRyXCczP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-5QZITI0V.js";import"./Rectangle-aTikb_XL.js";import"./useAnimationId-D8nxJkPr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D9bzYGSg.js";import"./tooltipContext-B-s-idYc.js";import"./ErrorBarContext-BQBIzBDM.js";import"./activeStyles-Bq4_vqIS.js";import"./SetGraphicalItem-S7riCo3r.js";import"./getZIndexFromUnknown-Btx5YI9x.js";import"./useEffectiveDataKey-veSpOnD7.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
