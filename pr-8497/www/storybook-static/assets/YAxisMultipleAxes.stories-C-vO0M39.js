import{R as t}from"./iframe-DGesmhLi.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DyAEooqe.js";import{R as l}from"./zIndexSlice-WuNjvjek.js";import{C as x}from"./ComposedChart-BPncvIAe.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DElIS_mb.js";import{L as a}from"./Line-BK0IEXvY.js";import{X as c}from"./XAxis-ks4DrKgB.js";import{T as g}from"./Tooltip-DxzOW66z.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CEKtfOWH.js";import"./get-cmkoey9f.js";import"./Label-LoCymn4l.js";import"./Text-BT8urEin.js";import"./ZIndexLayer-DomeMTFM.js";import"./index-hY8pduU5.js";import"./index-CEMfRbsx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dt-jj8ap.js";import"./redux-toolkit.esm-DhIt5nlR.js";import"./axisSelectors-CEpT93IM.js";import"./diverging-Bvmqcy9P.js";import"./CartesianAxis-CPAn6YxS.js";import"./Layer-CPYZrzD6.js";import"./types-jZYkQkaf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-wvRQJYtr.js";import"./index-CwRH-X28.js";import"./index-CpWqBKqt.js";import"./RechartsWrapper-C0jc85JR.js";import"./index-DpNCySaW.js";import"./fillDefinitions-CE5IcQMI.js";import"./CartesianChart-Y_f8yENe.js";import"./chartDataContext-DOrZuxrk.js";import"./CategoricalChart-nY6bCqlS.js";import"./dataEntryStyles-rTX-_Dkp.js";import"./Rectangle-QfoJ2x-z.js";import"./useAnimationId-DHsBjQAD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-AFOwwj6S.js";import"./tooltipContext-D4Hf3cSY.js";import"./ErrorBarContext-B_oOI55X.js";import"./activeStyles-B6Nt-Y1f.js";import"./SetGraphicalItem-e65eUKz6.js";import"./getZIndexFromUnknown-CyM5ODJ1.js";import"./useEffectiveDataKey-B2XIFEPP.js";import"./useZoomAwareAnimation-CVroMSoJ.js";import"./omit-BjXrDxOf.js";import"./isArguments-CIy8WeK-.js";import"./getRadiusAndStrokeWidthFromDot-mTuaDtHz.js";import"./Curve-JUMG91ut.js";import"./step-Cu4ohVzv.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BaaJvc47.js";import"./Dot-B6xgGl_I.js";import"./Symbols-B0oWqiWv.js";import"./symbol-CBox61pO.js";import"./getUniqPayload-BZEtILgr.js";import"./uniqBy-BibiG6RX.js";import"./iteratee-BfokSBjM.js";import"./Cross-kgORemyr.js";import"./Sector-D83YeyLC.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
