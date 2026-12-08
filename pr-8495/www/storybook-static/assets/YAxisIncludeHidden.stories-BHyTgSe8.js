import{r as f,R as e}from"./iframe-BXl_81OY.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-qJ_cwqdh.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Ce6ZxjCv.js";import{C as k}from"./ComposedChart-aGxFG1DN.js";import{X as K}from"./XAxis-D002BYdE.js";import{L as v}from"./Legend-Cuin288S.js";import{B as a}from"./Bar-BnO4bA9t.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B72ogqoE.js";import"./get-cmkoey9f.js";import"./Label-Cxl8YhV9.js";import"./Text-C-_IW7r9.js";import"./ZIndexLayer-Dqgp35Oc.js";import"./index-j2LVoBD-.js";import"./index-lX-TpieS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DZNyqU6p.js";import"./redux-toolkit.esm-Bq4_LG-o.js";import"./axisSelectors-0kKFzIda.js";import"./diverging-B2dCNPt6.js";import"./CartesianAxis-BjEiDHSO.js";import"./Layer-DDVCUvU7.js";import"./types-Bu8gRljY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-k_cSE0Zx.js";import"./index-CQsr-j4F.js";import"./index-CxFVHvzb.js";import"./RechartsWrapper-BhSb2_6r.js";import"./index-Bxvi2pkw.js";import"./fillDefinitions-BChsH9dj.js";import"./CartesianChart-CgaqYGi2.js";import"./chartDataContext-BZPnLicn.js";import"./CategoricalChart-cEFlTf56.js";import"./Symbols-CmJa7GDo.js";import"./symbol-MZRFSfNf.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DIIsuy7y.js";import"./uniqBy-DU6n0RSH.js";import"./iteratee-zFKISd6k.js";import"./isArguments-zymKnsAs.js";import"./dataEntryStyles-B7bP0NMT.js";import"./Rectangle-KU8Bj0LC.js";import"./useAnimationId-BDdxgv_1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B402cA10.js";import"./tooltipContext-Lt4vEx3n.js";import"./ErrorBarContext-CiMHOrUv.js";import"./activeStyles-CjNfNMRt.js";import"./SetGraphicalItem-C5UVEAZG.js";import"./getZIndexFromUnknown-Dvt475KQ.js";import"./useEffectiveDataKey-Dl719bV2.js";import"./useZoomAwareAnimation-BRIfRnzt.js";import"./omit-DWAEh-SC.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
