import{R as t}from"./iframe-yAMwKFAL.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-BySvucSa.js";import{R as h}from"./zIndexSlice-0O1khizf.js";import{L as A}from"./LineChart-D_jL8bvu.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-DB6oYu1A.js";import{X as f}from"./XAxis-C7fIxb3S.js";import{L as E}from"./Legend-QG0BMDNR.js";import{L as i}from"./Line-C-lxh6NG.js";import{T as v}from"./Tooltip-Bv7jedXo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BsQDtgdr.js";import"./get-DkFe6FfX.js";import"./Label-Dvm2sYkh.js";import"./Text-JqCGxyFX.js";import"./ZIndexLayer-Cw5UDhAM.js";import"./index-DbK1kh0x.js";import"./index-2o_a8RvH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-sTuksrXG.js";import"./redux-toolkit.esm-S-JQ95vU.js";import"./axisSelectors-B-ucrrh5.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Dwv4Knue.js";import"./tags-1ets24TJ.js";import"./Layer-DlB3ubue.js";import"./types-D2ICZOA2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-6prZkBPI.js";import"./index-Caj-8mkI.js";import"./index-4cNXvez4.js";import"./RechartsWrapper-BqBODq4w.js";import"./index-BQwGApNX.js";import"./fillDefinitions-BdeChNG4.js";import"./CartesianChart-BOonDnhg.js";import"./chartDataContext-CNF4Rmtv.js";import"./CategoricalChart-C5LYTVub.js";import"./Symbols-D_4P5wSJ.js";import"./symbol-B88LoLOR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BqPByBma.js";import"./step-BvkVbMTb.js";import"./zoomAnimationRegistry-v0bt0Zqb.js";import"./useAnimationId-DkqtBH4C.js";import"./dataEntryStyles-C9gy5_-S.js";import"./ActivePoints-DPErRhL3.js";import"./Dot-FbUbr8hw.js";import"./activeStyles-BK2toEUx.js";import"./ErrorBarContext-BNA2tIdv.js";import"./SetGraphicalItem-DDTA3TVP.js";import"./useIsDotOffScreen-DY5iDyDE.js";import"./ActiveShapeUtils-Bk5ckile.js";import"./useEffectiveDataKey-DiJU7Xc-.js";import"./Cross-CAuByTZl.js";import"./Rectangle-CiljG891.js";import"./util-Dxo8gN5i.js";import"./Sector-BifrNBUd.js";const Ot={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},jt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,jt as __namedExportsOrder,Ot as default};
