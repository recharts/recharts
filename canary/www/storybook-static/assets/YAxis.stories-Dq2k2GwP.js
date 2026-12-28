import{R as t}from"./iframe-B_rbGq3-.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-CDEYZxhu.js";import{R as h}from"./zIndexSlice-DQ7pVdRR.js";import{L as A}from"./LineChart-DpErWQ9K.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-z6clEGny.js";import{X as f}from"./XAxis-BB1o0prI.js";import{L as E}from"./Legend-DLs5BgB2.js";import{L as i}from"./Line-BQRUzb8U.js";import{T as v}from"./Tooltip-ByrQdjZk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bcmz-gMC.js";import"./get-DkFe6FfX.js";import"./Label-D8M7JZUc.js";import"./Text-D1yI8Muj.js";import"./ZIndexLayer-Cj92Vshx.js";import"./index-Cyst5W9O.js";import"./index-DewLIGi5.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CGWN-1g_.js";import"./redux-toolkit.esm-Dt29j-0S.js";import"./zoomAnimationRegistry-CCAWZE6T.js";import"./renderedTicksSlice-Ct7Yi_2k.js";import"./index-6TS4DFW2.js";import"./index-4ccL3uxv.js";import"./axisSelectors-DftMuDbh.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BxDRCudw.js";import"./tags-1ets24TJ.js";import"./Layer-Dze7eeYU.js";import"./types-D6OpPsGY.js";import"./getTicks-BoiYSWqk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CoC42r7C.js";import"./index-Dkjdih4y.js";import"./fillDefinitions-NXzVAMYj.js";import"./CartesianChart-DB7qV3_1.js";import"./chartDataContext-CdoLWt57.js";import"./CategoricalChart-D71g1yVg.js";import"./Symbols-CQWSMuQ8.js";import"./symbol-Ds1XFfjv.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BR5ow9bP.js";import"./step-Dq_NXhm0.js";import"./useAnimationId-Dk6wJ2gI.js";import"./dataEntryStyles-DgJGgeyD.js";import"./ActivePoints-eGDUy7Iu.js";import"./Dot-Kdhbz0A1.js";import"./activeStyles-CQ84n4Xu.js";import"./ErrorBarContext-Dm7Zrhli.js";import"./SetGraphicalItem-D7wzO_R7.js";import"./useIsDotOffScreen-BPwrNo6g.js";import"./ActiveShapeUtils-3GiNVE48.js";import"./useEffectiveDataKey-CdxDd6Ql.js";import"./Cross-CH0mZyqv.js";import"./Rectangle-TYoyWM90.js";import"./util-Dxo8gN5i.js";import"./Sector-B9GJMe8e.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Mt as __namedExportsOrder,jt as default};
