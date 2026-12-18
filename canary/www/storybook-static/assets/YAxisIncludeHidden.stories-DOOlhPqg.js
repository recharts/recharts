import{r as f,R as e}from"./iframe-CxxKI_vE.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CPz6Ye9M.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B3x-GMNU.js";import{C as k}from"./ComposedChart--trBw1tY.js";import{X as K}from"./XAxis-DPUFoVFM.js";import{L as v}from"./Legend-DNV9Z1aF.js";import{B as a}from"./Bar-BXZ7OULt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdWfaGo8.js";import"./get-DkFe6FfX.js";import"./Label-BClXFDzS.js";import"./Text-jIvPJ9SX.js";import"./ZIndexLayer-Cw0ERWQc.js";import"./index-BFXyzy6E.js";import"./index-CBo0_-UO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-m7mGXrox.js";import"./redux-toolkit.esm-D_6We1WT.js";import"./axisSelectors-gFtuZuPz.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-QuojV2CP.js";import"./tags-1ets24TJ.js";import"./Layer-Biv6MuJD.js";import"./types-C5FEuamj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-j_BE-NCT.js";import"./index-CpBjuRnO.js";import"./index-BKp-g8Si.js";import"./RechartsWrapper-53XTqX1c.js";import"./index-wkQ9DorS.js";import"./fillDefinitions-B_m0v1by.js";import"./CartesianChart-Cf-B-t_J.js";import"./chartDataContext-CRRnZgkg.js";import"./CategoricalChart-BrT7p9EQ.js";import"./Symbols-CJvyB_Ry.js";import"./symbol-B7GUMnLH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BE8KM2Ts.js";import"./Rectangle-CBa8RNN6.js";import"./useAnimationId-BME38BFz.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Lplzo8Hn.js";import"./tooltipContext-BIU0qJhH.js";import"./ErrorBarContext-DnUxO9Pd.js";import"./activeStyles-DKaGy7q1.js";import"./SetGraphicalItem-DtaoZvoV.js";import"./getZIndexFromUnknown-CyMwYymN.js";import"./useEffectiveDataKey-DlzBWNwf.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
