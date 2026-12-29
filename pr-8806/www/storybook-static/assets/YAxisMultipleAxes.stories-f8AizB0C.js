import{R as t}from"./iframe-Cvb-7qmV.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CFsgkZps.js";import{R as l}from"./zIndexSlice-5C_LEdbX.js";import{C as x}from"./ComposedChart-CgejK_xq.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CGWFJC7R.js";import{L as a}from"./Line-CpZDxvTG.js";import{X as c}from"./XAxis-D3zxez8J.js";import{T as g}from"./Tooltip-DQFSyo0T.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B1H2il2N.js";import"./get-DkFe6FfX.js";import"./Label-4jteheQD.js";import"./Text-BEyNjL1l.js";import"./ZIndexLayer-CUVWB4SS.js";import"./index-BcnPUqUK.js";import"./index-BdgYbvtw.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Pifz1nkw.js";import"./redux-toolkit.esm-sqfWwUEV.js";import"./zoomAnimationRegistry-BgGeg-EW.js";import"./renderedTicksSlice-CFwhKV3Q.js";import"./index-BdWepkKW.js";import"./index-BmcFgcvE.js";import"./axisSelectors-ClBiNkeQ.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CUkEc8pA.js";import"./tags-1ets24TJ.js";import"./Layer-B96gTxtW.js";import"./types-BzGiUGqG.js";import"./getTicks-DVTZ12z2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CgJnzxEa.js";import"./index-9vcxrw3z.js";import"./fillDefinitions-Cwkhc3dw.js";import"./CartesianChart-BD4PIoFF.js";import"./chartDataContext-faYvzpBu.js";import"./CategoricalChart-DPCeU0Bt.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-vh27zNGZ.js";import"./Rectangle-UcuHrf-k.js";import"./useAnimationId-DcVKBMHE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DkaIF8Tc.js";import"./tooltipContext-CUpq7ece.js";import"./ErrorBarContext-Bbwc4Ati.js";import"./activeRowSelectors-CIswhbhz.js";import"./activeStyles-CziqO8X6.js";import"./SetGraphicalItem-5Mgj02sM.js";import"./getZIndexFromUnknown-D3j_9Blx.js";import"./useEffectiveDataKey-CfnHfOlZ.js";import"./Curve-CZsStuno.js";import"./step-DFsV82JI.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Br2Cr6L9.js";import"./Dot-sxtp_11h.js";import"./Symbols-CUYWH5BT.js";import"./symbol-Dx197Z3K.js";import"./useIsDotOffScreen-DAqXRj28.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DlQMn70t.js";import"./Sector-DDH7XZfN.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
