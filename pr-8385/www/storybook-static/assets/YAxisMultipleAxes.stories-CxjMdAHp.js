import{R as t}from"./iframe-ssB97VFy.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-pi51liIP.js";import{R as l}from"./zIndexSlice-BkO4yXRr.js";import{C as x}from"./ComposedChart-dXAu67fD.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C8kn3QNK.js";import{L as a}from"./Line-0ThHo4IP.js";import{X as c}from"./XAxis-DXICTPjs.js";import{T as g}from"./Tooltip-WMnJDMdS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcB6GwQ6.js";import"./get-cmkoey9f.js";import"./Label-qRv1ypnL.js";import"./Text-E0iqMDcP.js";import"./ZIndexLayer-BuQWJSVb.js";import"./index-Bsi0CGWt.js";import"./index-Gd4s83dS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-yumvlOGB.js";import"./redux-toolkit.esm-Ds3ReRGE.js";import"./axisSelectors-B0pxib0x.js";import"./diverging-CLxxagxu.js";import"./CartesianAxis-GzhIEFj6.js";import"./Layer-D_lzSiMM.js";import"./types-z0NGm46m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BWDMZWGR.js";import"./index-CW4bITkp.js";import"./index-D7LyjAzI.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-qpoBbeFm.js";import"./index-B0XWVeAJ.js";import"./fillDefinitions-CH-m7UPh.js";import"./CartesianChart-DS-UIAog.js";import"./chartDataContext-C04wYlJL.js";import"./CategoricalChart-Dh8e4vAZ.js";import"./dataEntryStyles-CVmW7y1P.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-D85du6Ul.js";import"./useAnimationId-70lPX6YO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-7rjTbeaE.js";import"./tooltipContext-ChUGbQkQ.js";import"./ErrorBarContext-DKewM9a9.js";import"./activeStyles-QTzZtqU-.js";import"./SetGraphicalItem-81L1GKna.js";import"./getZIndexFromUnknown-BQ2XJ3U5.js";import"./useEffectiveDataKey-BoqzQC4u.js";import"./useZoomAwareAnimation-C-dun3rJ.js";import"./omit-B5OjWRKj.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-m3CWnTkh.js";import"./Curve-DXB4rF10.js";import"./step-C-eDu2Lk.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BFhNfsRA.js";import"./Dot-C26fYuiT.js";import"./Symbols-D_2zklx5.js";import"./symbol-CQ1aJk3H.js";import"./getUniqPayload-Dkmna_kS.js";import"./uniqBy-p6M3qZpq.js";import"./iteratee-CbgUdRWp.js";import"./Cross-C90Vz36B.js";import"./Sector-CDAJ-ZVc.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
