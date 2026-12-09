import{r as f,R as e}from"./iframe-DQOAmXcU.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CB9GEo66.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BHxdG0eD.js";import{C as k}from"./ComposedChart-CdDtI23-.js";import{X as K}from"./XAxis-BrWJJEch.js";import{L as v}from"./Legend-BrUmvPbw.js";import{B as a}from"./Bar-CRwLDMJh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B36aOpjU.js";import"./get-DkFe6FfX.js";import"./Label-D0fHQ6cG.js";import"./Text-Bl7kUhCJ.js";import"./ZIndexLayer-Bdn-CnyY.js";import"./index-Bzs-kuJs.js";import"./index-DCeX_EH2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-pHCjWMvw.js";import"./redux-toolkit.esm-DHi559Pz.js";import"./axisSelectors-BT-_KfjJ.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BD7qqN2e.js";import"./tags-1ets24TJ.js";import"./Layer-BIWco3kD.js";import"./types-BOdBD7e1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Nls2OtQr.js";import"./index-BRZIKywi.js";import"./index-Bn8UlDe2.js";import"./RechartsWrapper-BEWF1752.js";import"./index-FMe3nULd.js";import"./fillDefinitions-CQt3Rc5G.js";import"./CartesianChart-0sc2YReA.js";import"./chartDataContext-CMgHhmbr.js";import"./CategoricalChart-BuZJy4dw.js";import"./Symbols-QNsmNUjk.js";import"./symbol-hvNUsktF.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CQC13_2Y.js";import"./Rectangle-D4XI6_r-.js";import"./useAnimationId-D9ahEs-A.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BFGOqC07.js";import"./tooltipContext-CV-2ck8B.js";import"./ErrorBarContext-CsSCJ5oZ.js";import"./activeStyles-DLfxCB_O.js";import"./SetGraphicalItem-DcgUhPHu.js";import"./getZIndexFromUnknown-DKh2heH2.js";import"./useEffectiveDataKey-BOhWbaMf.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
