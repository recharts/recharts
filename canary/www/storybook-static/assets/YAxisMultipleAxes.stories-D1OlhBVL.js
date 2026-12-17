import{R as t}from"./iframe-P8ovW-_7.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DAFuV79q.js";import{R as l}from"./zIndexSlice-mKppo-OL.js";import{C as x}from"./ComposedChart-DNROcSsp.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DlSJzRAN.js";import{L as a}from"./Line-D2YSjpL3.js";import{X as c}from"./XAxis-DUPr5x5Q.js";import{T as g}from"./Tooltip-awHoojKJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dkz5wpj6.js";import"./get-DkFe6FfX.js";import"./Label-efrstdxO.js";import"./Text-D_PTffIw.js";import"./ZIndexLayer-Cr0fNRdm.js";import"./index-CodwTNbe.js";import"./index-x7ax77-B.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BoWy9YW3.js";import"./redux-toolkit.esm-DR4kJMNV.js";import"./axisSelectors-C0BNGVLs.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C1UUB0s3.js";import"./tags-1ets24TJ.js";import"./Layer-BKBohMe5.js";import"./types-ChVOpep4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D4rKNl5g.js";import"./index-Ch9uENXO.js";import"./index-CN0znjB6.js";import"./RechartsWrapper-DUP1gual.js";import"./index-B3VeuVSS.js";import"./fillDefinitions-v8udK-mX.js";import"./CartesianChart-DLAVGbek.js";import"./chartDataContext-CAAsOZyQ.js";import"./CategoricalChart-Dou6nFdI.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-fSTlXJHJ.js";import"./Rectangle-DrdrQ44-.js";import"./useAnimationId-D0XDwsB0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-bWKfjmYB.js";import"./tooltipContext-DEFROwas.js";import"./ErrorBarContext-BcNzdga2.js";import"./activeStyles-Btme3yUx.js";import"./SetGraphicalItem-BmHnZ3PX.js";import"./getZIndexFromUnknown-D9PZgetK.js";import"./useEffectiveDataKey-B6Y2-BiT.js";import"./getMaxDotSize-DF8W743d.js";import"./Curve-BU6FQ8vc.js";import"./step-CmGqtx4F.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BLc4ot4W.js";import"./Dot-DxiZ0UXu.js";import"./Symbols-9xSJn1_v.js";import"./symbol-Ckrif7dd.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bcx2pP9m.js";import"./Sector-ugwPruxd.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
