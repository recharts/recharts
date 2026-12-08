import{R as t}from"./iframe-DMakdxM6.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BwLFi944.js";import{R as l}from"./zIndexSlice-DeJ7FYpI.js";import{C as x}from"./ComposedChart-CQO4yAki.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CUGvaukg.js";import{L as a}from"./Line-Cbb25NFD.js";import{X as c}from"./XAxis-DFsSEinm.js";import{T as g}from"./Tooltip-9dCPL_9V.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BuhghYSj.js";import"./get-cmkoey9f.js";import"./Label-ClCST0FP.js";import"./Text-t0zdh4mb.js";import"./ZIndexLayer-BqYQk_Ku.js";import"./index-BQRSkjZp.js";import"./index-D2qlnCo4.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B5SFTKLF.js";import"./redux-toolkit.esm-CyUdSqiu.js";import"./axisSelectors-WENo5QRp.js";import"./diverging-BtrbAHDc.js";import"./CartesianAxis-DryXgfbf.js";import"./Layer-BJWww1dk.js";import"./types-CgcVjWWX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ChPqYYEo.js";import"./index-B6sUmlMp.js";import"./index-BOWB3x8a.js";import"./RechartsWrapper-Q5H2VfGH.js";import"./index-h0lwOxU2.js";import"./fillDefinitions-CM3HltFv.js";import"./CartesianChart-D3X3ztKr.js";import"./chartDataContext-CKUis0wb.js";import"./CategoricalChart-CMDkm3bl.js";import"./dataEntryStyles-CEhvDXDn.js";import"./Rectangle-Dhls8Aqj.js";import"./useAnimationId-b11mOlDh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bo4Aw0tR.js";import"./tooltipContext-CKrshda3.js";import"./ErrorBarContext-CwXVfrT9.js";import"./activeStyles-Dxlfootc.js";import"./SetGraphicalItem-DjsQrZIo.js";import"./getZIndexFromUnknown-DXsUfmBI.js";import"./useEffectiveDataKey-ChzkFvqQ.js";import"./useZoomAwareAnimation-Bf1ZBEbX.js";import"./omit-Datvt3ZT.js";import"./isArguments-CWbf9ZD-.js";import"./getRadiusAndStrokeWidthFromDot-CB5UzGXw.js";import"./Curve-CVhUD5lD.js";import"./step-BrS8ovYF.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B5uaTGMk.js";import"./Dot-B4UYRBmx.js";import"./Symbols-DZt94rYS.js";import"./symbol-vAuKqaSP.js";import"./getUniqPayload-Cf_Vo_vQ.js";import"./uniqBy-BEEJzgsj.js";import"./iteratee-C_e9uSak.js";import"./Cross-DJdORGww.js";import"./Sector-CpoFXCCB.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
