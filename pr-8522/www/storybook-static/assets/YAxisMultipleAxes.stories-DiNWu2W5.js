import{R as t}from"./iframe-DRuz_5S9.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BSAQobIq.js";import{R as l}from"./zIndexSlice-dPMxxS1t.js";import{C as x}from"./ComposedChart-BbSUf2Wa.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DsVYIASA.js";import{L as a}from"./Line-urH9HDxx.js";import{X as c}from"./XAxis-gFCKt50V.js";import{T as g}from"./Tooltip-BkK1SoI2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-xDAHL3jj.js";import"./get-DleaNqK5.js";import"./Label-kDaP_Pfl.js";import"./Text-C8yi2szj.js";import"./ZIndexLayer-Dt-YqAKY.js";import"./index-CxPkNwVz.js";import"./index-De1PvpIC.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bw8zJN1K.js";import"./redux-toolkit.esm-BkM-bOb2.js";import"./axisSelectors-Dt0NtEf0.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CaZTr-Ro.js";import"./Layer-CYi9sFM7.js";import"./types-CajgEyaw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ChmoNzFm.js";import"./index-BOEHTcbr.js";import"./index-CDtxZTSZ.js";import"./RechartsWrapper-CvGkyvNe.js";import"./index-ctwz3gwJ.js";import"./fillDefinitions-CnuP0PEQ.js";import"./CartesianChart-D8N7E1XM.js";import"./chartDataContext-GsEvk2HS.js";import"./CategoricalChart-BlJx2F54.js";import"./dataEntryStyles-9h_1dXgi.js";import"./Rectangle-79MFZIfK.js";import"./useAnimationId-BeMjifZq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BLcCV2LG.js";import"./tooltipContext--OsYqAZs.js";import"./ErrorBarContext-Br-96Tu7.js";import"./activeStyles-H_14sjyL.js";import"./SetGraphicalItem-BRB9m572.js";import"./getZIndexFromUnknown-g6sHLZ_X.js";import"./useEffectiveDataKey-B7tFCXf_.js";import"./useZoomAwareAnimation-CWRrR48j.js";import"./omit-BeG8KeYo.js";import"./isArguments-5U7K2sjB.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-DnMJYhoh.js";import"./Curve-BuLzAeYd.js";import"./step-Bo2otsNG.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C7_LwjGO.js";import"./Dot-D03HGerh.js";import"./Symbols-TGSzKlhH.js";import"./symbol-CNG2ND4P.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dbs1x2F4.js";import"./Sector-CRQUcGaC.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
